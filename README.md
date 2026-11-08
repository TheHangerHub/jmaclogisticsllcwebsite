# jmaclogisticsllc.org

Company site for JMAC Logistics LLC (SDVOSB). Built with [Vite](https://vitejs.dev/) on the same
design system as tommarler.com, retinted to JMAC navy and gold. Static output, no server needed.

| File | What it is |
|---|---|
| `index.html` | Home: services, process, past performance, contracting data, teaming, about, FAQ, contact form |
| `capability-statement.html` | One-page capability statement; "Print / Save as PDF" produces a letter-size PDF |
| `src/style.css` | tommarler.com tokens and components plus JMAC additions (bottom of file) |
| `src/main.js` | Nav, card glow, scroll reveal, Formspree contact form, print button |
| `public/` | Logos, favicon, OG image, robots, sitemap, llms.txt |

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # static files in dist/
```

## Before launch

- Add the UEI and CAGE code (search `TODO` in both HTML files). They must match SAM.gov exactly.
- The contact form posts to Formspree form `mgvrwpzr`, the same one the previous site used.
- Google Analytics property `G-NC15C6YB96`, also carried over.

## Deploy

On Vercel, import this repo; it detects Vite (build `npm run build`, output `dist`).
