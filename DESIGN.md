# Work page design system

## Reference and direction

Source: `context/Basics — Minimal Personal Template for Framer.html` and the two
supplied screenshots. Keep the small, left-aligned introduction, generous empty
space, quiet typographic navigation, white surfaces, quiet shadows, and Outfit
type.
The work grid changes to two columns with the image above the content.

## Foundations

| Role | Value |
| --- | --- |
| Page | `#f9f9f9` |
| Surface | `#ffffff` |
| Text and brand | `#000000` |
| Supporting text | `#666666` |
| Muted text | `#737373` |
| Subtle border | `#eeeeee` |
| Button outline | `#8a8a8a` |

Black is the provisional brand color, matching the reference. The filled case
study and résumé buttons use `primary`; website actions use an outlined variant.
Change the semantic primary tokens in `app/globals.css` to change the brand.

### Dark mode

Keep the same restrained neutral palette and Outfit typography. The page uses
`#111111`, surfaces use `#1a1a1a`, primary text uses `#f9f9f9`, supporting copy
uses `#c4c4c4`, and muted labels use `#b3b3b3`. Borders use `#303030`.
The primary résumé action inverts to a light surface with dark text; its existing
shimmer remains subtle. The cursor follows the foreground token. The theme
control sits beside the profile avatar, remembers the selected mode, and follows
the system preference until the visitor makes a choice.

- Typeface: Outfit, locally hosted, weights 400, 500, and 700.
- Introduction: 24px / 1.3, medium; one `h1`.
- Introduction copy: 18px / 1.65; muted.
- Project name: 18px / 1.4, medium; one `h2` per card.
- Stack labels and controls: 12–14px; normal or medium.
- Card corners: 10px. Controls: fully rounded.
- Card shadow: `0 2px 10px rgb(0 0 0 / 5%)`.
- Content width: 800px, widened modestly from the reference for two cards.
- Page inset: 20px minimum. Desktop top spacing: 100px.
- Intro-to-navigation gap: 64px. Navigation-to-grid gap: 32px.
- Grid gap: 24px. Card content inset: 24px.

## Page hierarchy

```text
Small avatar
Name / one-line introduction
GitHub  LinkedIn  Phone    Download my resume

Work   Stack   About   Contact

┌───────────────────┐  ┌───────────────────┐
│ Project thumbnail │  │ Project thumbnail │
├───────────────────┤  ├───────────────────┤
│ App name          │  │ App name          │
│ Icons + stack     │  │ Icons + stack     │
│ Website  [Study]  │  │ Website  [Study]  │
└───────────────────┘  └───────────────────┘
```

Cards have no descriptions. Project descriptions belong inside the case-study
dialog. No oversized headings, gradients, decorative labels, or extra card badges.
At widths below 640px, use one column and let the social/action row wrap.

## Components and behavior

Use shadcn Base UI Button, Card, Avatar, and Dialog. Keep the page and project data
on the server; use small client boundaries for dialogs. Use Lucide for interface
icons and locally imported Devicon SVGs for stack logos; use react-icons Feather icons for
GitHub, LinkedIn, and phone links beside the resume button.

Work is the only full page. Stack, About, and Contact open accessible dialogs
instead of navigating to unfinished routes. Case studies also open in a dialog.
Website links open in a new tab with an accessible indication.

[UPDATE] Stack now has its own `/stack` page, as requested. About, Contact, and
case studies continue to open dialogs. Work and Stack reuse the same profile,
navigation, and footer; the current page is marked by black text and an
understated underline.

### Stack page direction

Reuse the existing foundations: page `#f9f9f9`, surface `#ffffff`, brand `#000000`,
supporting copy `#666666`, muted copy `#737373`, and tracks `#eeeeee`. Keep Outfit
at the existing hero, title, body, and caption sizes. Content stays left aligned.

```text
Shared profile and navigation

My stack.
Short introduction

[Front end]  Back end  Dev & Ops
Category description

┌──────────────────────┐  ┌──────────────────────┐
│ Logo  React          │  │ Logo  Next.js         │
│       Short purpose  │  │       Short purpose  │
│ Familiarity      75% │  │ Familiarity      70% │
│ ━━━━━━━━━━━━━╸─────  │  │ ━━━━━━━━━━━━╸──────  │
└──────────────────────┘  └──────────────────────┘
```

The compact logo tiles and black meters carry the visual emphasis. Preserve the
existing 24px grid gaps, 10px card corners, and quiet shadows. Avoid a separate
hero banner or summary statistics: the shared profile is already the introduction.
Use one column below 640px. Tabs support arrow keys, with visible focus and reduced
motion. Keep the route and skill content on the server; hydrate only primitives.
Store editable example technologies and ratings in `lib/stack.ts`, and identify
the unconfirmed ratings on the page until personal values are supplied.

[UPDATE] The progress-card version is preserved at `/stack/progress`. The active
`/stack` route is now a grid of square white tiles with original-color logos and
Outfit names only. It retains the same three category pills, shared profile, and
navigation. No ratings, descriptions, or supplementary labels appear in the grid.

Grid direction: page `#f9f9f9`, tiles `#ffffff`, labels and active pill `#000000`,
inactive controls `#666666` on `#eeeeee`. Reuse the 10px corners and card shadow.
Keep the outer content left aligned; center each logo and name inside its square.
Use six columns on desktop, three below 768px, and two below 480px, with 16px gaps.
The references inform only the square-grid concept; retain the portfolio's light
surfaces, spacing, typography, and controls. Avoid decorative cells or animations.

```text
My stack.
[Front end] Back end Dev & Ops

[  logo  ] [  logo  ] [  logo  ] [  logo  ] [  logo  ] [  logo  ]
[  React ] [ Next.js] [   TS   ] [   JS   ] [Tailwind] [ Native ]
```

Keyboard focus must remain visible; dialogs need titles, close controls, focus
trapping, Escape support, and focus return. Respect reduced motion. Do not add
automatic entrance animations.

## Content boundaries

The supplied files contain reference content, not the owner's résumé or project
facts. Keep profile, projects, URLs, and résumé configuration in `lib/portfolio.ts`.
Use clearly identified example content until the owner provides real content.
Never fabricate project outcomes, clients, metrics, contact details, or a résumé.

## Button spacing

- Resume: fluid 46–50px high, 18–24px horizontal padding, 8–10px icon gap.
- Project actions: fluid 44–48px high, 16–20px horizontal padding, 8–10px icon gap.
- Project actions stack at full width below 480px; the form action also fills its row.
- Project action gap: fluid 10–14px; space above actions: fluid 16–24px.
- Social group to resume: 32px on desktop, 24px on mobile; 16px between wrapped rows.
- Button and link variants resolve to the same size; default icon padding must not override these values.
