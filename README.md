# BizSense

**A business dashboard demo: money, customers, marketing and calendar for one small salon.**

> **Demo data only.** The numbers are built into the code. Nothing is connected to a bank, store or calendar, and changes are not saved.

<p align="center"><img src="docs/dashboard.png" width="760" alt="BizSense dashboard with sample revenue, profit, customers and expenses"></p>

<p align="center"><sub>Sample data. Its dates move with the current month.</sub></p>

## Quick start

You need Node 18 or newer.

```bash
git clone https://github.com/brendan-in-tech/biz_sense.git
cd biz_sense
npm ci
npm run dev
```

Open <http://localhost:5173>. The clone is large because `node_modules` is committed.

## Pages

| Page | Address |
|---|---|
| Dashboard | `/` |
| Financial metrics and break-even calculator | `/metrics` |
| Transactions | `/transactions` |
| Marketing | `/marketing` |
| Customers | `/customers` |
| Competitors | `/competitors` |
| Calendar | `/calendar` |
| Settings | `/settings` |

## Known limits

- **Nothing is saved or connected.** All numbers are built-in sample data.
- **Open the dashboard first.** Only the dashboard loads the sample data, so other pages opened directly show zeros.

## Use your own data

The app reads everything through [`src/services/businessService.ts`](src/services/businessService.ts). Replace its sample data with calls to your own API and the pages follow.

## Project layout

| Path | What is in it |
|---|---|
| `src/pages/` | One folder per page |
| `src/components/` | Widgets, tooltips, break-even calculator |
| `src/contexts/`, `src/hooks/` | Shared state and loading |
| `src/services/` | Sample data |
| `src/utils/` | Formatting and transaction analytics |

Built with React 18, TypeScript, Vite, Tailwind CSS and Recharts.

## Commands

| Command | Does |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Type-check and build to `dist/` |
| `npm run preview` | Serve the build |
| `npm run lint` | Fails today: there is no ESLint configuration file |

## License

No `LICENSE` file yet. The previous README said MIT.
