<p align="center">
  <img src="assets/logo/cordel-logo.png" alt="Sem Aperreio logo" width="320">
</p>

# Sem Aperreio

**▶ [Try the live demo](https://filipebpitombeira.github.io/sem-aperreio/)** (click *demo mode* to load sample data)

🇧🇷 [Leia em português](README.pt-BR.md)

**Small-business finances, worry-free.** *"Sem aperreio"* is Northeast Brazilian slang for "no hassle".

A web app to manage the finances of a Brazilian **MEI** (*Microempreendedor Individual*, a simplified tax regime for self-employed micro-entrepreneurs with a yearly revenue cap). I built it to organize the finances of my own IT services business.

Built with plain **HTML, CSS and JavaScript**: no framework, no build step.

## Features

- **Transactions**: record income, expenses and owner's draw (*pró-labore*), with categories, filter and search
- **Revenue cap tracker**: shows how close the business is to the MEI yearly limit, drawn as a boat (revenue) sailing toward a lighthouse (the cap)
- **Monthly summary** in a notebook-style layout, and a **yearly bar chart**
- **Reserves**: owner's draw, cost of living, personal emergency fund and business cash goals
- **Tax checklist**: monthly DAS payments and the annual DASN-SIMEI deadline
- **Demo mode** with fictional data, so anyone can try it without typing anything
- **CSV export** to paste into a spreadsheet
- Light and dark themes, responsive layout

## How to run

1. Clone the repository and open the folder in VS Code.
2. Install the **Live Server** extension (Ritwick Dey).
3. Right-click `index.html` → **Open with Live Server**.

Opening `index.html` directly in the browser also works.

## Where data is stored

Locally, data is saved in the browser's **localStorage** (key `financas-mei-v1`), so it stays in that browser only.
When the app runs inside Claude, it uses the platform's database instead (`claude.use("db")`, in the `init()` function of `app.js`). Outside Claude that code is skipped automatically.

## Project structure

```
index.html     page structure (sections, form, tables)
style.css      visual design (colors in :root, light/dark theme, responsive layout)
app.js         all the logic
assets/logo/   logo and icon in three versions (SVG and PNG)
```

Main parts of `app.js`:

| Function | What it does |
| --- | --- |
| `limiteDe(year)` | MEI revenue cap for each year |
| `somas(list)` | Totals income, expenses, owner's draw and profit |
| `drawSea()` | Draws the boat-and-lighthouse revenue illustration |
| `renderMes()` / `renderChart()` | Monthly summary and yearly chart |
| `renderLista()` | Transaction table, filter and search |
| `renderDas()` | Tax payment checklist |
| `makeDemo()` | Fictional data for demo mode |
| `init()` | Loads data from Claude's database or localStorage |

## Design

The visual identity is inspired by the culture of Ceará, in Northeast Brazil: *cordel* woodcut prints, the *jangada* fishing raft and the *mandacaru* cactus. The official logo is the woodcut-style sun with a currency sign.

Palette: sun `#F2B705` · clay `#D9541E` · sea `#0F5E8C` · cactus `#2F6B3A` · paper `#E8D3A9` · ink `#1E1A16`
Fonts: Alfa Slab One and Figtree (Google Fonts).

## Roadmap

- [ ] Edit an existing transaction
- [ ] JSON backup export and import
- [ ] Client list and revenue-by-client report
- [ ] Custom categories
- [ ] Own backend (Node + SQLite or Supabase) with login, to sync across devices
- [ ] Rewrite in React or Vue as a learning exercise

> The MEI limits and rules in the app are for information only. Confirm decisions with an accountant.

## Author

**Filipe Pitombeira**: IT technician transitioning into software development. [GitHub profile](https://github.com/filipebpitombeira)
