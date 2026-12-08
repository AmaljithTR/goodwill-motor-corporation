# Goodwill Motor Corporation: Website

Product catalogue website with enquiry by phone, WhatsApp and email, plus a separate staff admin portal for the catalogue, receipts and analytics.

**Status:** Planning and design (draft v0.3, 8 Dec 2026). Two design directions (v1 and v2), final choice pending; screens listed in `specs/07-design-gaps.md` still to be added. Framework choice open. No application code until the specs and design are approved.

| Read | For |
|---|---|
| [design/prototype.html](design/prototype.html) | Public website design. Open in a browser. |
| [design/admin.html](design/admin.html) | Admin portal design (demo sign-in shown on screen) |
| [design/prototype-v2.html](design/prototype-v2.html) | Alternative v2: public website (charcoal, framed layout) |
| [design/admin-v2.html](design/admin-v2.html) | Alternative v2: admin portal |
| [design/design-system.md](design/design-system.md) | Colours, type, components, screens |
| [specs/00-principles.md](specs/00-principles.md) | Rules every feature must meet |
| [specs/01-requirements.md](specs/01-requirements.md) | What we are building |
| [specs/02-architecture.md](specs/02-architecture.md) | Stack, alternatives, running cost |
| [specs/03-data-model.md](specs/03-data-model.md) | Catalogue structure and search |
| [specs/04-security-performance.md](specs/04-security-performance.md) | Targets and controls |
| [specs/05-delivery-plan.md](specs/05-delivery-plan.md) | Phases and timeline |
| [specs/06-open-questions.md](specs/06-open-questions.md) | To settle with the customer |
| [specs/07-design-gaps.md](specs/07-design-gaps.md) | Screens and features not yet in the design |
| [specs/08-future-shop.md](specs/08-future-shop.md) | Adding online shopping later |

## Spec-driven workflow
1. **Specify**: write `specs/features/NNN-name/spec.md` (user stories, acceptance criteria).
2. **Plan**: add `plan.md` (routes, schema changes, risks).
3. **Tasks**: add `tasks.md` (small, testable steps).
4. **Build**: tests from the acceptance criteria first, then code.
5. **Verify**: criteria and budgets pass in CI. If behaviour changes, update the spec in the same commit.
