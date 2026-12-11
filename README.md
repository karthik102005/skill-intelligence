# Skill Intelligence UI

React + Vite + Tailwind CSS implementation of the Skill Intelligence design (see `design/DESIGN.md`).

```bash
npm install
npm run dev     # http://localhost:5173
npm run build
```

## Screens

| Route | Screen |
| --- | --- |
| `/` | Landing page |
| `/signin` | Sign in / create account |
| `/profile-setup` | Learner profile & role setup |
| `/dashboard` | Learner dashboard |
| `/assessment` | Competency assessment |
| `/skill-gap` | Skill gap analysis & recommendations |
| `/trainer/quiz-studio` | Trainer AI quiz generation & review |
| `/catalogue` | Sample course catalogue (search, filters, add to path) |
| `/courses/:id` | Course modules with saved progress |
| `/forgot-password` | Password reset |
| `/trainer/frameworks` | Trainer: competency frameworks & role targets |
| `/trainer/catalogue` | Trainer: course catalogue (add, publish/unpublish) |
| `/trainer/activity` | Trainer: learner activity (filters, reminders, CSV export) |

The floating button at the bottom right switches between screens.

## Structure

- `src/pages/markup/*Markup.jsx` — page markup, generated from the design HTML with `scripts/html2jsx.py`.
- `src/behaviors.js` — page interactions (tabs, quiz flow, filters, approvals) and navigation between screens.
- `tailwind.config.js` — design tokens (colors, type scale, spacing, radii, motion).
