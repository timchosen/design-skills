# Plain HTML templates: medical

One self-contained homepage per style. No build step, no framework: open any file in a browser.

| File | Style |
|---|---|
| `01-clinical-trust.html` | Clinical trust |
| `02-warm-community-care.html` | Warm community care |
| `03-accessible-public-service.html` | Accessible public service |
| `04-telehealth-app.html` | Telehealth app |
| `05-premium-private-practice.html` | Premium private practice |
| `06-specialist-and-research.html` | Specialist and research |

Each file has:
- the Google Fonts link for its pairing and a `noindex` robots tag (keep it while the page is a test),
- one `<style>` block: reset, shared section layout, reduced-motion rules, then the style's own CSS,
- a full homepage: skip link, utility bar (phone and hours placeholders), nav with a `<details>` mobile menu and "Book a visit", the hero from the style board, services, how booking works, locations and opening hours (a real table), for patients (registration, prescriptions, forms, languages, accessibility, records), an "If you need help today" block, FAQ (`<details>`) and footer,
- style extras: team placeholders (02), contact options and accessibility statement link (03), pricing card (04), principles, membership and an enquiry form (05), referral pathway, clinicians' area and downloads (06),
- a small inline script for reveal-on-scroll and closing the mobile menu.

Booking widgets and forms are accessible markup (fieldsets, labels, radio inputs) that don't submit anywhere. Images are drawn placeholders and labelled as such.

**Riverbend Family Clinic is made up.** Replace every name, address, phone number, opening time, service and price with real, checked details, add real photography only with consent, and check local health-advertising and privacy rules before launch. Don't add health claims, outcome figures, clinician credentials or reviews unless they are real and approved.

To move a style into React, Vue, Svelte, Astro, WordPress or Webflow, see [`../../../saas-landing-styles/references/stacks.md`](../../../saas-landing-styles/references/stacks.md).
