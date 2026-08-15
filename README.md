# CodeAuto — Workflow Drafting Sheet

A visual designer for HR processes — onboarding, leave approval, document verification — built as a **drafting sheet**: you draw the process, and a checker marks up what is wrong before you can run it.

**Live demo:** https://codeaut0.vercel.app

---

## Why a drafting sheet

The app's defining behaviour is not the canvas, it's the validation: *"workflow must have an End node"*, *"node is not connected"*. That is a draughtsman and a checker, so the interface is drawn from engineering drawings.

| Element | What it does |
|---|---|
| **Ruled sheet** | A measured grid, not a decorative dot field |
| **Legend** | The node palette, labelled with reference codes (ST, TK, AP, AU, EN) |
| **Checks** | Numbered outstanding issues; clicking one selects the offending node |
| **Title block** | Bottom-right, the way every drawing carries one: sheet name, node and link counts, checked status |

Numbering appears only on the checklist, where the count is real. Hairline rules carry structure instead of shadows; shadows are reserved for nodes, which sit *on* the sheet.

## Features

- Drag-and-drop canvas built on React Flow with five node types
- Type-specific configuration forms per node
- Live structural validation with click-to-locate issues
- Workflow simulation with a step-by-step execution log
- Real connection counts per node in the inspector

## Tech stack

| Layer | Technology |
|---|---|
| UI | React 19, TypeScript, Vite |
| Canvas | React Flow (`@xyflow/react`) |
| State | Zustand |
| Forms | React Hook Form |
| Styling | Tailwind v4 base, hand-written design system |
| Mock API | MSW |

## Design tokens

| Token | Value | Role |
|---|---|---|
| Sheet | `#edefea` | Drafting paper |
| Ink | `#1f252a` | Graphite |
| Stamp | `#b0392c` | Checker's red — failures only |
| Verify | `#2f6b4f` | Passed checks |
| Select | `#1f4e79` | Drafting blue — selection |

Type is IBM Plex Sans Condensed for annotations, IBM Plex Sans for UI, IBM Plex Mono for references and counts.

## Running locally

```bash
git clone https://github.com/JamesKevinJones/CodeAut0.git
cd CodeAut0
npm install
npm run dev
```

## Build

```bash
npm run build
npm run preview
npm run lint
```

## Notes

The redesign also removed some dishonest UI and fixed a production bug:

- **Fabricated node metrics.** Every task node rendered the same four hardcoded numbers (`11 / 27 / 41 / 72`) behind eye, pin, tick and refresh icons, which read as telemetry and measured nothing. Nodes now show a specification table populated from node data.
- **A hardcoded health badge.** The inspector always showed a green *"Node Reachability: Operational"*, whatever the node's actual state. It now reports real incoming and outgoing edge counts and says *Not connected* when that is true.
- **Dead navigation.** Dashboard, Compliance and Scheduler links (with a static "11" badge) went nowhere. Removed — the app is one screen.
- **The mock API never ran in production.** MSW was gated behind `import.meta.env.DEV`, so the deployed demo 404'd on `/api/automations` and the automation action list was empty for every visitor. The worker now starts in production too, since this app has no backend.

## Elsewhere

Part of [my portfolio](https://portfolio-website-eight-kappa-iwtiz3w2ef.vercel.app),
which introduces each project by the thing it refuses to do. This one refuses to
run a workflow that doesn't check out.

## License

MIT
