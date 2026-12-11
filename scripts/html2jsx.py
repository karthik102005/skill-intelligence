"""Convert a design HTML file's <body> into a React JSX page component."""
import json, re, sys
from html.parser import HTMLParser

VOID = {"area","base","br","col","embed","hr","img","input","link","meta","source","track","wbr"}
SVG_TAGS = {"lineargradient":"linearGradient","radialgradient":"radialGradient","clippath":"clipPath","fegaussianblur":"feGaussianBlur"}
ATTR_MAP = {"class":"className","for":"htmlFor","tabindex":"tabIndex","readonly":"readOnly","autocomplete":"autoComplete",
            "maxlength":"maxLength","colspan":"colSpan","rowspan":"rowSpan","viewbox":"viewBox","preserveaspectratio":"preserveAspectRatio",
            "gradientunits":"gradientUnits","gradienttransform":"gradientTransform","stddeviation":"stdDeviation","srcset":"srcSet",
            "crossorigin":"crossOrigin","autofocus":"autoFocus","enctype":"encType","xmlns:xlink":"xmlnsXlink","xlink:href":"xlinkHref",
            "datetime":"dateTime","novalidate":"noValidate","spellcheck":"spellCheck","inputmode":"inputMode"}
DROP = {"onsubmit","onclick"}

def camel(name):
    return re.sub(r"-([a-z])", lambda m: m.group(1).upper(), name)

def style_obj(s):
    parts = {}
    for decl in s.split(";"):
        if ":" not in decl: continue
        k, v = decl.split(":", 1)
        k = k.strip(); v = v.strip()
        if k.startswith("--"): parts[k] = v
        else: parts[camel(k)] = v
    return "{" + json.dumps(parts) + "}"

def esc_text(t):
    return re.sub(r"[{}<>]", lambda m: "{'" + m.group(0) + "'}", t)

class Conv(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.out = []; self.in_body = False; self.skip = 0; self.body_class = ""
        self.select_stack = []
    def attrs_str(self, tag, attrs):
        res = []
        for k, v in attrs:
            if k in DROP: continue
            if tag == "body": continue
            if k == "style": res.append(f"style={style_obj(v or '')}"); continue
            if k == "selected" and tag == "option":
                if self.select_stack and self.cur_option_value is not None:
                    idx = self.select_stack[-1]
                    self.out[idx] = self.out[idx].replace("__DEFAULT__", f" defaultValue={json.dumps(self.cur_option_value, ensure_ascii=False)}")
                continue
            if k == "checked": k = "defaultChecked"
            elif k == "value" and tag in ("input", "textarea"): k = "defaultValue"
            else:
                k = ATTR_MAP.get(k, k)
                if tag in ("svg","path","circle","rect","line","polyline","polygon","g","stop","linearGradient","defs","ellipse","text") and "-" in k:
                    k = camel(k) if not k.startswith(("aria-", "data-")) else k
            if v is None:
                res.append(k)
            elif '"' in v or "\\" in v:
                res.append(f"{k}={{{json.dumps(v, ensure_ascii=False)}}}")
            else:
                res.append(f'{k}="{v}"')
        return (" " + " ".join(res)) if res else ""
    def handle_starttag(self, tag, attrs):
        if tag == "body":
            self.in_body = True; self.body_class = dict(attrs).get("class", ""); return
        if not self.in_body: return
        if tag in ("script", "style"): self.skip += 1; return
        if self.skip: return
        tag = SVG_TAGS.get(tag, tag)
        if tag == "option":
            d = dict(attrs); self.cur_option_value = d.get("value")
            if self.cur_option_value is None: self.pending_option = True
        a = self.attrs_str(tag, attrs)
        if tag == "select":
            self.out.append(f"<{tag}{a}__DEFAULT__>"); self.select_stack.append(len(self.out) - 1); return
        if tag == "option" and dict(attrs).get("value") is None and any(k == "selected" for k, _ in attrs):
            self.option_selected_idx = self.select_stack[-1] if self.select_stack else None
        self.out.append(f"<{tag}{a} />" if tag in VOID else f"<{tag}{a}>")
    def handle_startendtag(self, tag, attrs):
        if not self.in_body or self.skip: return
        tag = SVG_TAGS.get(tag, tag)
        self.out.append(f"<{tag}{self.attrs_str(tag, attrs)} />")
    def handle_endtag(self, tag):
        if tag == "body": self.in_body = False; return
        if not self.in_body: return
        if tag in ("script", "style"): self.skip -= 1; return
        if self.skip or tag in VOID: return
        if tag == "select" and self.select_stack:
            idx = self.select_stack.pop(); self.out[idx] = self.out[idx].replace("__DEFAULT__", "")
        self.out.append(f"</{SVG_TAGS.get(tag, tag)}>")
    def handle_data(self, data):
        if not self.in_body or self.skip: return
        if getattr(self, "option_selected_idx", None) is not None and data.strip():
            idx = self.option_selected_idx
            self.out[idx] = self.out[idx].replace("__DEFAULT__", f" defaultValue={json.dumps(data.strip(), ensure_ascii=False)}")
            self.option_selected_idx = None
        self.out.append(esc_text(data))
    def handle_comment(self, data):
        if self.in_body and not self.skip:
            self.out.append("{/*" + data.replace("*/", "* /") + "*/}")

src, name = sys.argv[1], sys.argv[2]
c = Conv(); c.feed(open(src).read())
body = "".join(c.out).strip()
print(f"""export default function {name}Markup() {{
  return (
    <div className="{c.body_class} min-h-screen">
{body}
    </div>
  );
}}""")
