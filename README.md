# Hypixel SkyBlock Forge Flipper

A browser-based calculator that tracks **120 Dwarven Forge recipes** in Hypixel SkyBlock — spanning materials, gemstones, reforge stones, pets, tools/drills/Topaz Rod, armour, equipment, drill parts, accessories, chisels, lanterns, and travel scrolls. It fetches live Hypixel SkyBlock v2 [Bazaar](https://api.hypixel.net/#tag/SkyBlock/paths/~1v2~1skyblock~1bazaar/get) and [Auction House](https://api.hypixel.net/#tag/SkyBlock/paths/~1v2~1skyblock~1auctions/get) BIN prices directly in the browser (**no Hypixel API key required**) and ranks the most profitable forge flips in real time.

- **Hypixel API:** [api.hypixel.net](https://api.hypixel.net/)

## Project History

This repository is an AI-assisted **v2 overhaul** built on top of the original hand-built repository, [Hypixel-Skyblock-Forge-Flip-v1](https://github.com/BillyJaf/Hypixel-Skyblock-Forge-Flip-v1) (which itself expanded on the earlier [Hypixel-Skyblock-Forge-Flip-Old](https://github.com/BillyJaf/Hypixel-Skyblock-Forge-Flip-Old)).

The original [Hypixel-Skyblock-Forge-Flip](https://github.com/BillyJaf/Hypixel-Skyblock-Forge-Flip) repository has been left untouched as a record of the simpler hand-built v1 tool.

## Key Features

- **Live Market Pricing & Resilience**
  - Fetches Bazaar data in parallel with an **8-worker paginated Auction House BIN** loader featuring live page-progress tooltips (`loaded/total pages`).
  - Automatically retries transient `429` and `5xx` responses with exponential backoff (`250ms`, `500ms`), cancels stale or unmounted requests via `AbortController`, and surfaces non-destructive error snackbars with **Retry** and **Dismiss** actions while keeping previously loaded prices visible on refresh failure.
- **Accurate Auction Matching**
  - Strips reforges across armour, drills, equipment, and fishing rods (`Topaz Rod`), as well as cosmetic symbols, Unicode Private Use Area glyphs, and Master Stars.
  - Filters forgeable pets to `LEGENDARY` tier only, and ignores non-BIN and claimed auctions.
- **Zero-Order Bazaar Protection & Non-Market Costs**
  - Treats zero-order Bazaar sides as unavailable (`No Data Available`) rather than `0`.
  - Natively models non-market ingredients such as `Purse Coins` (`1` coin per unit) and `Free` (`Chisel`, `0` cost).
- **Forge Time, Independent Market Taxes & Pricing Modes**
  - **Quick Forge** slider (`0–20`): reduces forge time by `10% + 0.5%` per level for levels `1–19` (`10.5%`–`19.5%`) and `30%` at level `20`.
  - **Cole Quick Forge** toggle (with info tooltip): applies Mayor Cole's `-25%` Molten Forge perk stacked multiplicatively with HotM Quick Forge (`effectiveTime = baseTime × quickForgeMultiplier × 0.75`).
  - **Independent Market Taxes** (each with an info tooltip):
    - **Bazaar Tax:** select `No Tax`, `1%`, `1.125%`, or `1.25%` (matching Elizabeth's Bazaar Flipper account upgrades), applied only when selling Bazaar items.
    - **AH BIN Tax:** independent toggle applying tiered listing fees (`1%` for `< 10M`, `2%` for `10M–<100M`, `2.5%` for `≥ 100M`) plus `1%` claim tax on sales above `1,000,000` coins, capped at `sellPrice - 1,000,000` to match Hypixel's `1M` floor — applied only when selling AH BIN items.
  - **Quick Sorting & Order Modes:** switch between **Profit Per Hour** and **Profit Per Forge** directly above the item grid (alongside a live filtered item counter), and configure **Buy From** (`Insta Buy` / `Buy Order`) and **Sell To** (`Insta Sell` / `Sell Offer`) in Settings.
- **Ingredient Breakdown Modal**
  - Click any item card (or focus it and press `Enter`/`Space`) to inspect per-ingredient quantities, colour-coded market source badges (`BZ`, `AH`, `Purse`, `Free`), per-unit and subtotal costs, applicable market tax deduction, `Net Profit (Per Forge)`, and live updates as prices finish loading.
- **Filtering, Search & Persistence**
  - Filter by **Bazaar Items** (with nested **Gemstones** and **Reforges** toggles) and **Auction Items** (with nested **Pets** and **Tools** toggles) in a side-by-side modal, plus **Minimum Forge Time** presets (`Any`, `≥ 10m`, `≥ 1h`, `≥ 6h`, `≥ 12h`, evaluated against effective forge time).
  - Search any recipe via the toolbar autocomplete, reset filters in one click, and persist settings and filters automatically in `localStorage` (with backward-compatible sanitisation for legacy tax settings).

## Tech Stack

- **UI & Build:** React 19, TypeScript 5.9, Vite 7, Material UI (MUI v7)
- **Testing:** Vitest + React Testing Library (**117** unit and component tests across 15 test suites)
- **Code Quality:** ESLint, Prettier

## Getting Started (Local Development)

### Prerequisites

- [Node.js](https://nodejs.org/) **v20+** and **npm**

### Setup & Scripts

Install dependencies first:

```bash
npm install
```

Available `package.json` scripts:

| Command                  | Description                                           |
| ------------------------ | ----------------------------------------------------- |
| `npm run dev`            | Start the Vite local development server               |
| `npm run build`          | Type-check (`tsc -b`) and build the production bundle |
| `npm run preview`        | Preview the production build locally                  |
| `npm run typecheck`      | Run TypeScript type checking without emitting files   |
| `npm run lint`           | Run ESLint across the workspace                       |
| `npm run prettier:check` | Verify code and Markdown formatting with Prettier     |
| `npm run prettier`       | Format all supported files in place with Prettier     |
| `npm test`               | Run the full Vitest test suite once                   |
| `npm run test:watch`     | Run Vitest in interactive watch mode                  |

## Usage Walkthrough

### 1. Load Live Market Prices & Sort Results

When you open the app, it immediately requests live data from the Hypixel SkyBlock v2 [Bazaar](https://api.hypixel.net/#tag/SkyBlock/paths/~1v2~1skyblock~1bazaar/get) and [Auction House](https://api.hypixel.net/#tag/SkyBlock/paths/~1v2~1skyblock~1auctions/get) endpoints. Bazaar prices typically appear within a second, followed shortly by Auction House BIN prices as the 8-worker loader finishes paginating.

A controls bar above the grid displays the live count of matching items and lets you toggle sorting directly between **Profit Per Hour** and **Profit Per Forge**. Each card displays a `BZ` or `AH` market badge, effective forge time, compact ingredient cost, sell price, and profit (labelled `(After Tax)` whenever tax is enabled for that item's sell market).

![Main grid showing the controls bar with item count, inline sort toggle, and live ranked forge flips](docs/screenshots/main-grid.png)

### 2. Filter Out Unrealistic Short Flips

When sorted by **Profit Per Hour**, 30-second Auction House flips such as the **Titanium Drill DR-X655** often rank at the top. Achieving those hourly rates requires continuously buying ingredients, forging every 30 seconds, and finding buyers on the Auction House — which is rarely practical.

Click the **Filter** icon in the top-left corner to open the **Filter Items** modal:

![Side-by-side Filter Items modal showing Bazaar Items, Auction Items, Minimum Forge Time presets, and Reset/Apply buttons](docs/screenshots/filter-modal.png)

From here, you can either:

- Disable **Auction Items** to view liquid Bazaar-only flips (where buy orders and sell offers provide consistent liquidity), and/or
- Pick a **Minimum Forge Time** preset (`≥ 10m`, `≥ 1h`, `≥ 6h`, or `≥ 12h`) to hide rapid flips based on your effective forge duration.

Click **Apply Filters** to update the grid, or **Reset Filters** (in the modal or on the empty-state screen) to restore all categories and clear the minimum time.

![Filtered grid showing Bazaar-only flips with a minimum forge time of 1 hour and updated item count](docs/screenshots/filtered-view.png)

### 3. Inspect the Ingredient Breakdown Modal

Click any item card — or tab to it and press `Enter` or `Space` — to open its **Ingredient Breakdown** modal. The modal lists every required ingredient with its quantity, colour-coded market source badge (`BZ`, `AH`, `Purse`, or `Free`), per-unit price, and subtotal, followed by total ingredient cost, product sell price, applicable market tax deduction, `Net Profit (Per Forge)`, and active sort metric. If market data is still loading when you open the modal, values update live as soon as the fetch completes.

![Ingredient Breakdown modal showing Per Unit and Subtotal columns, colour-coded source badges, tax deduction, and net profit summary](docs/screenshots/ingredient-breakdown.png)

### 4. Configure Settings (Forge Speed, Taxes & Pricing Modes)

Click the **Settings** (gear) icon in the top-right corner to adjust:

- **Quick Forge Level (`0–20`)** and **Cole Quick Forge** (`-25%` Molten Forge perk)
- **AH BIN Tax** toggle (tiered `1%–2.5%` listing fee + `1%` claim tax above `1M` on AH sales)
- **Bazaar Tax** (`No Tax`, `1%`, `1.125%`, or `1.25%` on Bazaar sales)
- **Buy From:** `Insta Buy` or `Buy Order`
- **Sell To:** `Insta Sell` or `Sell Offer`

Click **Apply Settings** to recalculate all flips and save your preferences to `localStorage`.

![Settings modal showing Quick Forge slider, Cole toggle, independent AH BIN and Bazaar tax controls with info icons, and Buy/Sell toggles](docs/screenshots/settings-modal.png)

### 5. Search for a Specific Recipe

Use the **Item Search** autocomplete bar in the top toolbar to jump directly to any recipe. Items excluded by your active filters remain visible in the dropdown as disabled options — adjust or reset your filters if an item cannot be selected. Clearing the search box returns to the full filtered grid.

![Item Search autocomplete bar in the top toolbar with an item selected](docs/screenshots/item-search.png)

### 6. Manually Refetch Market Data

Although fresh prices are fetched automatically on page load, you can manually refresh either market at any time using the toolbar icons next to **Settings**:

- **Shopping Cart icon (`Refetch Bazaar Items`):** refetches Bazaar prices.
- **Storefront icon (`Refetch Auction Items`):** refetches all Auction House BIN pages, displaying live page progress in its tooltip while loading and the last-updated timestamp once complete.

If a refresh fails, an error snackbar appears with **Retry** and **Dismiss** buttons while keeping your previously loaded prices intact.

![Top-right toolbar highlighting the Bazaar and Auction refetch buttons with the Auction tooltip](docs/screenshots/refetch-toolbar.png)
