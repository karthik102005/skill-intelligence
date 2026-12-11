import { COURSES } from './data/sample.js';
import { KEYS, readStored, writeStored, profileRole } from './data/store.js';

function applyProfileRole() {
  document.querySelectorAll('p').forEach(function (p) {
    if (p.textContent.trim() === 'Senior Statistical Officer') p.textContent = profileRole('Senior Statistical Officer');
  });
}

var ASSESSMENT = [
  { domain: 'Survey Sampling', answer: 1, options: ['Simple random sampling without replacement', 'Stratified random sampling with proportional allocation', 'Convenience sampling across urban wards', 'Systematic circular sampling without frames'] },
  { domain: 'Time Series', answer: 0, options: ['To remove calendar-composition effects so they are not mistaken for seasonality or trend', 'To increase the number of observations in the series', 'To convert the series to annual frequency', 'To remove outliers caused by survey non-response'] },
  { domain: 'Data Standards', answer: 1, options: ['ISO 9001 quality management', 'SDMX (Statistical Data and Metadata eXchange)', 'XBRL financial reporting taxonomy', 'Dublin Core document metadata'] }
];

var QUESTION_BANK = {
  'Survey Sampling & Design': [
    { stem: 'Which estimator is unbiased for the population total under simple random sampling without replacement?', options: ['N times the sample mean', 'The sample total', 'The sample median times n', 'The largest sampled value times N'], answer: 0, source: 'Section 2.4 — Estimation of Totals, p. 9' },
    { stem: 'What does the design effect (deff) of a complex survey compare?', options: ['Variance under the actual design vs. SRS of the same size', 'Response rates across two survey rounds', 'Cost of two alternative sampling frames', 'Bias of two competing estimators'], answer: 0, source: 'Section 5.1 — Design Effects, p. 31' },
    { stem: 'Why are sampling weights adjusted for unit non-response?', options: ['To shorten field operations', 'To reduce bias from differential response across groups', 'To increase the effective sample size', 'To remove the need for stratification'], answer: 1, source: 'Section 6.3 — Weight Adjustment, p. 39' }
  ],
  'Time Series & Seasonal Adjustment': [
    { stem: 'In X-13ARIMA-SEATS, what is the main purpose of the regARIMA step?', options: ['Pre-adjust for outliers and calendar effects and extend the series', 'Compute fixed index weights', 'Benchmark quarterly data to annual totals', 'Impute missing survey records'], answer: 0, source: 'Section 4.2 — regARIMA Modelling, p. 22' },
    { stem: 'Which diagnostic indicates residual seasonality after adjustment?', options: ['Significant seasonal peaks in the spectrum of the adjusted series', 'A rising trend-cycle component', 'A falling survey response rate', 'Negative month-on-month growth'], answer: 0, source: 'Section 4.6 — Adjustment Diagnostics, p. 27' },
    { stem: 'When should a multiplicative decomposition be preferred over an additive one?', options: ['When the series contains negative values', 'When seasonal amplitude grows with the level of the series', 'When the series is published annually', 'When the series has no outliers'], answer: 1, source: 'Section 4.1 — Decomposition Models, p. 20' }
  ],
  'SDMX & Open Data Dissemination': [
    { stem: 'In SDMX, which artefact defines the dimensions, attributes and measures of a dataset?', options: ['The Data Structure Definition (DSD)', 'The release calendar', 'The agency scheme', 'The REST query URL'], answer: 0, source: 'Section 7.2 — Data Structure Definitions, p. 44' },
    { stem: 'What is the role of a code list in SDMX?', options: ['Encrypt published observations', 'Enumerate the allowed values for a dimension or attribute', 'Store unit-level microdata', 'Schedule dataset releases'], answer: 1, source: 'Section 7.3 — Code Lists & Concepts, p. 46' },
    { stem: 'Which licence characteristic is essential for a dataset to count as open data?', options: ['Paid access tiers for bulk users', 'Permission to reuse and redistribute the data', 'Viewing only through an official portal', 'Prior registration with the ministry'], answer: 1, source: 'Section 8.1 — Open Data Principles, p. 52' }
  ],
  'Index Number & Price Statistics': [
    { stem: 'A Laspeyres price index uses quantity weights from which period?', options: ['The base period', 'The current period', 'An average of base and current periods', 'No quantity weights are used'], answer: 0, source: 'Section 9.1 — Index Formulae, p. 58' },
    { stem: 'Why is chain-linking used in long-running consumer price indices?', options: ['To update weights while keeping a continuous series', 'To remove seasonality from the index', 'To convert prices into a reference currency', 'To reduce the number of items priced'], answer: 0, source: 'Section 9.4 — Chain-linking, p. 63' },
    { stem: 'How should a quality change in a replacement item be handled?', options: ['Ignore it and compare prices directly', 'Apply a quality adjustment so only pure price change is measured', 'Drop the item from the index permanently', 'Double the weight of the replacement item'], answer: 1, source: 'Section 9.6 — Quality Adjustment, p. 66' }
  ]
};

// Page interactions ported from the original design prototypes.
// Each function receives `on` (an AbortSignal-bound addEventListener) and `navigate`.

export function landing({ on, navigate }) {
      // Mobile navigation toggle
      var toggleBtn = document.getElementById('mobile-menu-toggle');
      var drawer = document.getElementById('mobile-nav-drawer');
      var menuIcon = document.getElementById('mobile-menu-icon');

      if (toggleBtn && drawer && menuIcon) {
        on(toggleBtn, 'click', function () {
          var isHidden = drawer.classList.contains('hidden');
          drawer.classList.toggle('hidden');
          toggleBtn.setAttribute('aria-expanded', isHidden ? 'true' : 'false');
          menuIcon.textContent = isHidden ? 'close' : 'menu';
        });

        var navLinks = drawer.querySelectorAll('.mobile-nav-link');
        navLinks.forEach(function (link) {
          on(link, 'click', function () {
            drawer.classList.add('hidden');
            toggleBtn.setAttribute('aria-expanded', 'false');
            menuIcon.textContent = 'menu';
          });
        });
      }

      // Interactive trainer approval button in Feature 4 mockup
      var editDraftBtn = Array.prototype.find.call(document.querySelectorAll('button'), function (b) { return b.textContent.trim() === 'Edit Draft'; });
      if (editDraftBtn) on(editDraftBtn, 'click', function () { navigate('/signin'); });

      var approveBtn = document.getElementById('approve-mcq-btn');
      if (approveBtn) {
        on(approveBtn, 'click', function () {
          var approved = approveBtn.getAttribute('data-approved') === 'true';
          if (!approved) {
            approveBtn.setAttribute('data-approved', 'true');
            approveBtn.textContent = 'Approved & Published';
            approveBtn.classList.remove('bg-light-primary', 'hover:bg-electric-blue');
            approveBtn.classList.add('bg-success-green', 'text-on-success-green');
          } else {
            approveBtn.setAttribute('data-approved', 'false');
            approveBtn.textContent = 'Approve & Publish';
            approveBtn.classList.remove('bg-success-green', 'text-on-success-green');
            approveBtn.classList.add('bg-light-primary', 'hover:bg-electric-blue');
          }
        });
      }

      // Subtle scroll-reveal for sections below the fold
      var prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (!prefersReduced && 'IntersectionObserver' in window) {
        var revealSections = document.querySelectorAll('.reveal-section');
        var observer = new IntersectionObserver(function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.remove('is-pending');
              observer.unobserve(entry.target);
            }
          });
        }, { threshold: 0.08 });

        revealSections.forEach(function (section) {
          var rect = section.getBoundingClientRect();
          if (rect.top > window.innerHeight) {
            section.classList.add('is-pending');
            observer.observe(section);
          }
        });
      }
}

export function signIn({ on, navigate }) {
      var tabSignIn = document.getElementById('tab-signin');
      var tabSignUp = document.getElementById('tab-signup');
      var heading = document.getElementById('auth-heading');
      var subheading = document.getElementById('auth-subheading');
      var roleField = document.getElementById('role-field');
      var submitBtn = document.getElementById('submit-auth-btn');
      var googleText = document.getElementById('google-btn-text');

      function setMode(mode) {
        if (mode === 'signin') {
          tabSignIn.classList.add('bg-light-surface-container-lowest', 'text-midnight-navy', 'shadow-sm');
          tabSignUp.classList.remove('bg-light-surface-container-lowest', 'text-midnight-navy', 'shadow-sm');
          heading.textContent = 'Welcome back';
          subheading.textContent = 'Sign in with your Google account or official credentials.';
          roleField.classList.add('hidden');
          roleField.classList.remove('flex');
          submitBtn.textContent = 'Sign In to Workspace';
          googleText.textContent = 'Continue with Google';
        } else {
          tabSignUp.classList.add('bg-light-surface-container-lowest', 'text-midnight-navy', 'shadow-sm');
          tabSignIn.classList.remove('bg-light-surface-container-lowest', 'text-midnight-navy', 'shadow-sm');
          heading.textContent = 'Create your account';
          subheading.textContent = 'Get started with Google or register your official email.';
          roleField.classList.remove('hidden');
          roleField.classList.add('flex');
          submitBtn.textContent = 'Create Account';
          googleText.textContent = 'Sign up with Google';
        }
      }

      on(tabSignIn, 'click', function () { setMode('signin'); });
      on(tabSignUp, 'click', function () { setMode('signup'); });

      // Password reveal toggle
      var togglePw = document.getElementById('toggle-password');
      var pwInput = document.getElementById('auth-password');
      var eyeIcon = document.getElementById('password-eye');
      on(togglePw, 'click', function () {
        var isPw = pwInput.type === 'password';
        pwInput.type = isPw ? 'text' : 'password';
        eyeIcon.textContent = isPw ? 'visibility_off' : 'visibility';
        togglePw.setAttribute('aria-label', isPw ? 'Hide password' : 'Show password');
      });

      // Google login interactive feedback
      var googleBtn = document.getElementById('google-login-btn');
      var googleStatus = document.getElementById('google-auth-status');
      on(googleBtn, 'click', function () {
        googleStatus.classList.remove('hidden');
      });

      // Navigation glue: sign in goes to the dashboard, new accounts go to profile setup.
      on(document.getElementById('auth-form'), 'submit', function (e) {
        e.preventDefault();
        var isSignUp = tabSignUp.classList.contains('shadow-sm');
        var role = document.getElementById('auth-role').value;
        if (role === 'trainer' && isSignUp) navigate('/trainer/quiz-studio');
        else navigate(isSignUp ? '/profile-setup' : '/dashboard');
      });
      on(googleBtn, 'click', function () {
        setTimeout(function () { navigate('/profile-setup'); }, 1200);
      });
}

export function profileSetup({ on, navigate }) {
      var chips = document.querySelectorAll('.skill-chip');
      function chipName(chip) { return chip.textContent.replace(' ✓', '').trim(); }
      function setChip(chip, active) {
        var text = chipName(chip);
        chip.classList.toggle('bg-soft-lavender', active);
        chip.classList.toggle('border-light-primary', active);
        chip.classList.toggle('text-on-soft-lavender', active);
        chip.classList.toggle('bg-light-surface', !active);
        chip.classList.toggle('border-light-outline-variant', !active);
        chip.classList.toggle('text-light-on-surface', !active);
        chip.textContent = active ? text + ' ✓' : text;
      }
      var fields = { role: 'profile-role', dept: 'profile-dept', exp: 'profile-exp', goal: 'profile-goal' };
      var saved = readStored(KEYS.profile, null);
      if (saved) {
        Object.keys(fields).forEach(function (k) {
          var el = document.getElementById(fields[k]);
          if (el && saved[k]) el.value = saved[k];
        });
        if (saved.skills) chips.forEach(function (chip) { setChip(chip, saved.skills.indexOf(chipName(chip)) !== -1); });
      }
      chips.forEach(function (chip) {
        on(chip, 'click', function () { setChip(chip, !chip.classList.contains('bg-soft-lavender')); });
      });
      var form = document.getElementById('save-profile-btn').closest('form');
      on(form, 'submit', function (e) {
        e.preventDefault();
        var profile = { skills: [] };
        Object.keys(fields).forEach(function (k) { profile[k] = document.getElementById(fields[k]).value; });
        chips.forEach(function (chip) { if (chip.classList.contains('bg-soft-lavender')) profile.skills.push(chipName(chip)); });
        writeStored(KEYS.profile, profile);
        navigate('/assessment');
      });
}
export function dashboard({ on, navigate }) {
      applyProfileRole();
      var btn = document.getElementById('dash-menu-toggle');
      var nav = document.getElementById('dash-mobile-nav');
      var icon = document.getElementById('dash-menu-icon');
      if (btn && nav && icon) {
        on(btn, 'click', function () {
          var isHidden = nav.classList.contains('hidden');
          nav.classList.toggle('hidden');
          btn.setAttribute('aria-expanded', isHidden ? 'true' : 'false');
          icon.textContent = isHidden ? 'close' : 'menu';
        });
      }
}

export function assessment({ on, navigate }) {
      applyProfileRole();
      // Runs before the original Next handler: after submitting, the button leads to the skill gap report.
      var submitted = false;
      on(document.getElementById('next-q-btn'), 'click', function (e) {
        var label = document.getElementById('next-q-label');
        if (submitted) {
          e.stopImmediatePropagation();
          navigate('/skill-gap');
          return;
        }
        if (label.textContent.trim() === 'Submit Assessment') {
          submitted = true;
          setTimeout(function () { label.textContent = 'View Skill Gap Analysis'; }, 0);
        }
      });
      var btn = document.getElementById('assess-menu-toggle');
      var nav = document.getElementById('assess-mobile-nav');
      var icon = document.getElementById('assess-menu-icon');
      if (btn && nav && icon) {
        on(btn, 'click', function () {
          var isHidden = nav.classList.contains('hidden');
          nav.classList.toggle('hidden');
          btn.setAttribute('aria-expanded', isHidden ? 'true' : 'false');
          icon.textContent = isHidden ? 'close' : 'menu';
        });
      }

      var options = document.querySelectorAll('.assess-option');
      var feedback = document.getElementById('assess-feedback');
      var answeredText = feedback.textContent.trim();
      var answers = [];
      var scored = false;
      var domainEl = Array.prototype.find.call(document.querySelectorAll('span'), function (sp) { return sp.textContent.trim().indexOf('Domain:') === 0; });
      options.forEach(function (opt) {
        on(opt, 'click', function () {
          if (scored) return;
          options.forEach(function (o) {
            o.classList.remove('border-light-primary', 'bg-soft-lavender');
            o.classList.add('border-light-outline-variant', 'bg-light-surface');
          });
          opt.classList.remove('border-light-outline-variant', 'bg-light-surface');
          opt.classList.add('border-light-primary', 'bg-soft-lavender');
          answers[currentIdx] = Number(opt.getAttribute('data-idx'));
          feedback.textContent = answeredText;
          feedback.classList.remove('hidden');
        });
      });

      var questions = [
        'Which sampling approach ensures every subgroup within a heterogeneous population is represented proportionally before stage-two household selection?',
        'In seasonal adjustment of monthly economic time series, why is calendar and trading-day adjustment applied prior to trend-cycle extraction?',
        'Which standard governs the structural exchange of statistical data and metadata across national and international agencies?'
      ];
      var currentIdx = 0;
      var qNum = document.getElementById('q-num');
      var qText = document.getElementById('assess-question-text');
      var bar = document.getElementById('assess-progress-bar');
      var prevBtn = document.getElementById('prev-q-btn');
      var nextBtn = document.getElementById('next-q-btn');
      var nextLabel = document.getElementById('next-q-label');

      function renderQuestion() {
        qNum.textContent = currentIdx + 1;
        qText.textContent = questions[currentIdx];
        bar.style.width = Math.round(((currentIdx + 1) / questions.length) * 100) + '%';
        prevBtn.disabled = currentIdx === 0;
        nextLabel.textContent = currentIdx === questions.length - 1 ? 'Submit Assessment' : 'Next Question';
        var q = ASSESSMENT[currentIdx];
        if (domainEl) domainEl.textContent = 'Domain: ' + q.domain;
        options.forEach(function (o, i) {
          var spans = o.querySelectorAll('span');
          spans[spans.length - 1].textContent = q.options[i];
          var picked = answers[currentIdx] === i;
          o.classList.toggle('border-light-primary', picked);
          o.classList.toggle('bg-soft-lavender', picked);
          o.classList.toggle('border-light-outline-variant', !picked);
          o.classList.toggle('bg-light-surface', !picked);
        });
        feedback.textContent = answeredText;
        feedback.classList.toggle('hidden', answers[currentIdx] == null);
      }

      on(nextBtn, 'click', function () {
        if (currentIdx < questions.length - 1) {
          currentIdx += 1;
          renderQuestion();
        } else {
          scored = true;
          prevBtn.disabled = true;
          options.forEach(function (o) { o.classList.add('cursor-default'); });
          var correct = ASSESSMENT.filter(function (q, i) { return answers[i] === q.answer; }).length;
          writeStored(KEYS.assessment, { correct: correct, total: ASSESSMENT.length, at: Date.now() });
          feedback.textContent = 'Assessment submitted! You answered ' + correct + ' of ' + ASSESSMENT.length + ' correctly. Your competency profile and skill-gap recommendations have been updated.';
          feedback.classList.remove('hidden');
        }
      });

      on(prevBtn, 'click', function () {
        if (!scored && currentIdx > 0) {
          currentIdx -= 1;
          renderQuestion();
        }
      });
}

export function skillGap({ on, navigate }) {
      applyProfileRole();
      document.querySelectorAll('[data-si-added]').forEach(function (el) { el.remove(); });
      var result = readStored(KEYS.assessment, null);
      var benchmark = Array.prototype.find.call(document.querySelectorAll('p'), function (p) { return p.textContent.trim() === 'Target benchmark: 85'; });
      if (result && benchmark) {
        var latest = document.createElement('p');
        latest.setAttribute('data-si-added', '');
        latest.className = 'font-body text-body-sm text-light-on-surface-variant';
        latest.textContent = 'Latest assessment: ' + result.correct + ' of ' + result.total + ' correct (' + new Date(result.at).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' }) + ')';
        benchmark.after(latest);
      }
      // Mobile nav toggle
      var toggleBtn = document.getElementById('portal-menu-toggle');
      var drawer = document.getElementById('portal-mobile-nav');
      var menuIcon = document.getElementById('portal-menu-icon');

      if (toggleBtn && drawer && menuIcon) {
        on(toggleBtn, 'click', function () {
          var isHidden = drawer.classList.contains('hidden');
          drawer.classList.toggle('hidden');
          toggleBtn.setAttribute('aria-expanded', isHidden ? 'true' : 'false');
          menuIcon.textContent = isHidden ? 'close' : 'menu';
        });
      }

      // Interactive competency filter pills
      var filterBtns = document.querySelectorAll('.gap-filter-btn');
      var rows = document.querySelectorAll('.competency-row');

      filterBtns.forEach(function (btn) {
        on(btn, 'click', function () {
          var filter = btn.getAttribute('data-filter');

          filterBtns.forEach(function (b) {
            b.classList.remove('bg-midnight-navy', 'text-on-midnight-navy');
            b.classList.add('bg-light-surface', 'border', 'border-light-outline-variant', 'text-light-on-surface');
          });
          btn.classList.remove('bg-light-surface', 'border', 'border-light-outline-variant', 'text-light-on-surface');
          btn.classList.add('bg-midnight-navy', 'text-on-midnight-navy');

          rows.forEach(function (row) {
            var status = row.getAttribute('data-status');
            if (filter === 'all' || status === filter) {
              row.classList.remove('hidden');
            } else {
              row.classList.add('hidden');
            }
          });
        });
      });

      // Interactive course start toggle
      var courseBtns = document.querySelectorAll('.course-action-btn');
      var courseIdFor = function (btn) {
        var h3 = btn.closest('article') && btn.closest('article').querySelector('h3');
        var shown = h3 && COURSES.find(function (c) { return c.title === h3.textContent.trim(); });
        var saved = shown && readStored(KEYS.courses, COURSES).find(function (c) { return c.id === shown.id; });
        return saved && saved.status === 'Published' ? shown.id : null;
      };
      var markAdded = function (btn) {
        btn.textContent = 'Added to Active Path';
        btn.classList.remove('bg-light-surface', 'border', 'border-light-outline-variant', 'text-light-on-surface');
        btn.classList.add('bg-success-container', 'text-on-success-container');
      };
      var markUnavailable = function (btn) {
        btn.textContent = 'Not Available';
        btn.disabled = true;
        btn.classList.add('opacity-60', 'cursor-not-allowed');
      };
      var path = readStored(KEYS.path, ['ts-13']);
      courseBtns.forEach(function (btn) {
        if (btn.textContent.trim() === 'Start Course') {
          var id = courseIdFor(btn);
          if (!id) markUnavailable(btn);
          else if (path.indexOf(id) !== -1) markAdded(btn);
        }
        on(btn, 'click', function () {
          var label = btn.textContent.trim();
          if (label === 'Continue Module') return navigate('/courses/ts-13');
          if (label === 'Added to Active Path') {
            var addedId = courseIdFor(btn);
            return addedId && navigate('/courses/' + addedId);
          }
          if (label !== 'Start Course') return;
          var courseId = courseIdFor(btn);
          if (!courseId) return markUnavailable(btn);
          markAdded(btn);
          var current = readStored(KEYS.path, ['ts-13']);
          if (current.indexOf(courseId) === -1) writeStored(KEYS.path, current.concat(courseId));
        });
      });
}

export function quizStudio({ on, navigate }) {
      // Mobile nav toggle
      var toggleBtn = document.getElementById('admin-menu-toggle');
      var drawer = document.getElementById('admin-mobile-nav');
      var menuIcon = document.getElementById('admin-menu-icon');

      if (toggleBtn && drawer && menuIcon) {
        on(toggleBtn, 'click', function () {
          var isHidden = drawer.classList.contains('hidden');
          drawer.classList.toggle('hidden');
          toggleBtn.setAttribute('aria-expanded', isHidden ? 'true' : 'false');
          menuIcon.textContent = isHidden ? 'close' : 'menu';
        });
      }

      // Interactive trainer approval workflow
      function updateCounts() {
        var cards = document.querySelectorAll('.mcq-card');
        var pending = 0;
        var approved = 0;
        cards.forEach(function (card) {
          if (card.getAttribute('data-status') === 'approved') {
            approved += 1;
          } else {
            pending += 1;
          }
        });
        document.getElementById('pending-count').textContent = pending;
        document.getElementById('approved-count').textContent = approved;
        document.getElementById('publish-count-btn').textContent = approved;
      }

      // Effects can run twice (StrictMode); drop nodes a previous run inserted.
      document.querySelectorAll('[data-si-added]').forEach(function (el) { el.remove(); });
      var cards = Array.prototype.slice.call(document.querySelectorAll('.mcq-card'));

      function setApproved(card, approved) {
        var badge = card.querySelector('.status-badge');
        var btn = card.querySelector('.approve-mcq-btn');
        card.setAttribute('data-status', approved ? 'approved' : 'pending');
        badge.textContent = approved ? 'Approved' : 'Pending Review';
        badge.classList.toggle('bg-warning-container', !approved);
        badge.classList.toggle('text-on-warning-container', !approved);
        badge.classList.toggle('bg-success-container', approved);
        badge.classList.toggle('text-on-success-container', approved);
        btn.textContent = approved ? 'Approved ✓' : 'Approve Question';
        btn.classList.toggle('bg-light-primary', !approved);
        btn.classList.toggle('text-light-on-primary', !approved);
        btn.classList.toggle('hover:bg-electric-blue', !approved);
        btn.classList.toggle('bg-success-container', approved);
        btn.classList.toggle('text-on-success-container', approved);
      }

      // Saved review state, keyed by card position: { status: {i}, stems: {i}, generated: [draft] }
      function saveCard(i, field, value) {
        var saved = readStored(KEYS.quiz, {});
        saved[field] = Object.assign({}, saved[field]);
        saved[field][i] = value;
        writeStored(KEYS.quiz, saved);
      }

      var template = cards[0].cloneNode(true);
      var queueNote = Array.prototype.find.call(document.querySelectorAll('span'), function (sp) { return /draft items$/.test(sp.textContent.trim()); });
      var NEUTRAL = 'p-3 rounded-lg border border-light-outline-variant bg-light-surface font-body text-body-sm text-light-on-surface';
      var CORRECT = 'p-3 rounded-lg border border-success-green bg-success-container/50 font-body text-body-sm text-on-success-container font-medium';

      function buildCard(draft, i) {
        var card = template.cloneNode(true);
        card.setAttribute('data-si-added', '');
        setApproved(card, false);
        card.querySelector('.font-mono').textContent = 'Q' + String(i + 1).padStart(2, '0');
        var tags = card.querySelectorAll('.font-mono ~ span');
        tags[0].textContent = draft.competency;
        tags[1].textContent = draft.level;
        card.querySelector('.question-stem').textContent = draft.stem;
        card.querySelectorAll('.grid > div').forEach(function (div, j) {
          var letter = String.fromCharCode(65 + j) + '. ';
          div.className = j === draft.answer ? CORRECT : NEUTRAL;
          div.textContent = letter + draft.options[j] + (j === draft.answer ? ' ✓' : '');
        });
        card.querySelector('p span:last-child').textContent = 'Source: ' + draft.source;
        cards[cards.length - 1].after(card);
        cards.push(card);
        bindCard(card, i);
        return card;
      }

      function updateQueueNote() {
        if (queueNote) queueNote.textContent = 'Showing ' + cards.length + ' draft items';
      }

      function bindCard(card, i) {
        on(card.querySelector('.approve-mcq-btn'), 'click', function () {
          var approved = card.getAttribute('data-status') !== 'approved';
          setApproved(card, approved);
          saveCard(i, 'status', approved ? 'approved' : 'pending');
          updateCounts();
        });

        var editBtn = card.querySelector('.edit-mcq-btn');
        on(editBtn, 'click', function () {
          var stem = card.querySelector('.question-stem');
          var editing = stem.getAttribute('contenteditable') === 'true';
          stem.setAttribute('contenteditable', editing ? 'false' : 'true');
          stem.classList.toggle('ring-2', !editing);
          stem.classList.toggle('ring-light-primary', !editing);
          stem.classList.toggle('rounded', !editing);
          stem.classList.toggle('p-2', !editing);
          editBtn.textContent = editing ? 'Edited ✓' : 'Save Edit';
          stem.classList.add('whitespace-pre-line');
          if (editing) saveCard(i, 'stems', stem.innerText.trim());
          else stem.focus();
        });
      }

      cards.forEach(bindCard);
      var savedQuiz = readStored(KEYS.quiz, {});
      (savedQuiz.generated || []).forEach(function (draft) { buildCard(draft, cards.length); });
      function restoreCard(card, i, savedQuiz) {
        var status = savedQuiz.status && savedQuiz.status[i];
        if (status) setApproved(card, status === 'approved');
        var stem = savedQuiz.stems && savedQuiz.stems[i];
        if (stem) {
          var stemEl = card.querySelector('.question-stem');
          stemEl.textContent = stem;
          stemEl.classList.add('whitespace-pre-line');
        }
      }
      cards.forEach(function (card, i) { restoreCard(card, i, savedQuiz); });
      updateCounts();
      updateQueueNote();

      // Publish approved questions
      var publishBtn = document.getElementById('publish-approved-btn');
      if (publishBtn) {
        on(publishBtn, 'click', function () {
          var label = publishBtn.querySelector('span:last-child');
          var original = label.innerHTML;
          var count = document.querySelectorAll('.mcq-card[data-status="approved"]').length;
          label.textContent = count ? 'Published ' + count + ' to Course Bank ✓' : 'Approve a question first';
          publishBtn.disabled = true;
          setTimeout(function () {
            label.innerHTML = original;
            document.getElementById('publish-count-btn').textContent = document.querySelectorAll('.mcq-card[data-status="approved"]').length;
            publishBtn.disabled = false;
          }, 2000);
        });
      }

      // Source document upload
      var browseBtn = Array.prototype.find.call(document.querySelectorAll('button'), function (b) { return b.textContent.trim() === 'Browse Files'; });
      if (browseBtn) {
        var fileInput = document.createElement('input');
        fileInput.type = 'file';
        fileInput.accept = '.pdf,.docx,.txt';
        fileInput.className = 'hidden';
        fileInput.setAttribute('data-si-added', '');
        browseBtn.after(fileInput);
        on(browseBtn, 'click', function () { fileInput.click(); });
        on(fileInput, 'change', function () {
          var file = fileInput.files && fileInput.files[0];
          if (!file) return;
          var nameEl = Array.prototype.find.call(document.querySelectorAll('p.truncate'), function (p) { return /\.(pdf|docx|txt)$/i.test(p.textContent.trim()); });
          if (nameEl) nameEl.textContent = file.name;
          browseBtn.textContent = 'Replace File';
        });
      }

      // Generate drafts from the sample question bank
      var genBtn = document.getElementById('generate-drafts-btn');
      if (genBtn) {
        on(genBtn, 'click', function () {
          var competency = document.getElementById('competency-select').value;
          var level = document.getElementById('level-select').value;
          var count = parseInt(document.getElementById('count-select').value, 10) || 3;
          var saved = readStored(KEYS.quiz, {});
          var generated = saved.generated || [];
          // Render drafts another tab generated first, so new drafts get the next free positions.
          var staticCount = cards.filter(function (c) { return !c.hasAttribute('data-si-added'); }).length;
          generated.slice(cards.length - staticCount).forEach(function (d) {
            var i = cards.length;
            buildCard(d, i);
            restoreCard(cards[i], i, saved);
          });
          var used = generated.map(function (d) { return d.stem; });
          var fresh = (QUESTION_BANK[competency] || []).filter(function (q) { return used.indexOf(q.stem) === -1; }).slice(0, count);
          var label = genBtn.querySelector('span:last-child');
          var original = 'Generate Draft MCQs';
          if (!fresh.length) {
            label.textContent = 'No new drafts for this competency';
          } else {
            var added = fresh.map(function (q) {
              var draft = Object.assign({ competency: competency, level: level }, q);
              generated.push(draft);
              return buildCard(draft, cards.length);
            });
            saved.generated = generated;
            writeStored(KEYS.quiz, saved);
            updateCounts();
            updateQueueNote();
            label.textContent = 'Added ' + added.length + ' Draft' + (added.length === 1 ? '' : 's') + ' to Review Queue';
            added[0].scrollIntoView({ behavior: 'smooth', block: 'center' });
          }
          genBtn.disabled = true;
          setTimeout(function () {
            label.textContent = original;
            genBtn.disabled = false;
          }, 1800);
        });
      }
}
