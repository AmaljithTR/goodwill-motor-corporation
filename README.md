# Goodwill Motor Corporation: Website

Product catalogue website with enquiry by phone, WhatsApp and email, plus a staff admin for managing products.

**Status:** Planning and design (draft v0.1, 8 Dec 2026). No application code until the specs and design are approved.

| Read | For |
|---|---|
| [design/prototype.html](design/prototype.html) | Clickable design. Open in a browser. |
| [design/design-system.md](design/design-system.md) | Colours, type, components, screens |
| [specs/00-principles.md](specs/00-principles.md) | Rules every feature must meet |
| [specs/01-requirements.md](specs/01-requirements.md) | What we are building |
| [specs/02-architecture.md](specs/02-architecture.md) | Stack, alternatives, running cost |
| [specs/03-data-model.md](specs/03-data-model.md) | Catalogue structure and search |
| [specs/04-security-performance.md](specs/04-security-performance.md) | Targets and controls |
| [specs/05-delivery-plan.md](specs/05-delivery-plan.md) | Phases and timeline |
| [specs/06-open-questions.md](specs/06-open-questions.md) | To settle with the customer |

## Spec-driven workflow
1. **Specify**: write `specs/features/NNN-name/spec.md` (user stories, acceptance criteria).
2. **Plan**: add `plan.md` (routes, schema changes, risks).
3. **Tasks**: add `tasks.md` (small, testable steps).
4. **Build**: tests from the acceptance criteria first, then code.
5. **Verify**: criteria and budgets pass in CI. If behaviour changes, update the spec in the same commit.
