# SnapStock UI

The frontend for SnapStock — a tool that turns a photo of a handwritten or WhatsApp order into a priced quotation in minutes, for kirana distributors and shop owners.

This repo is the React frontend only. The AI/agent backend lives in a separate repo, [snapstock-backend](#), and is connected purely via a configured API URL — no shared code between them.

---

## What this is

Preparing a price estimate from a handwritten order list normally takes a merchant two to three hours: reading each line by hand, looking up the price, typing it into a sheet. SnapStock's pitch is simple — upload the photo, get a structured estimate back, with anything uncertain clearly flagged for a quick manual check instead of silently guessed.

This UI covers:

- **Home** — the pitch, with a live animated receipt that "prints" itself as the signature visual
- **Demo** — upload an order photo, generate an estimate, see matched items (priced) and unmatched items (flagged) side by side
- **About** — the problem, how it works, who it's for, and an honest note on what's built so far vs. what's on the roadmap

---

## Tech stack

| Layer      | Technology                                          |
| ---------- | --------------------------------------------------- |
| Framework  | React + TypeScript                                  |
| Build tool | Vite                                                |
| Routing    | React Router                                        |
| Styling    | Plain CSS with a design-token system (no framework) |

---

## Design system

Colors, type, and spacing are defined as CSS variables in `src/tokens.css` rather than hardcoded — change a value there and it updates everywhere.

- **Palette** — warm ledger-paper background, deep ink text, a single marigold accent for active/primary states, stamp-red reserved only for flagging unmatched items
- **Type** — Space Grotesk for headings, Inter for body text, IBM Plex Mono for anything resembling a receipt line (items, prices, totals) — deliberately chosen since real thermal receipts are monospaced
- **Signature element** — the animated printing receipt on the homepage, meant to demonstrate the product's actual behavior rather than decorate the page

---

## Project structure

    snapstock-ui/
    ├── src/
    │   ├── components/
    │   │   ├── Nav.tsx           # top navigation (Logo, Demo, About)
    │   │   └── ReceiptDemo.tsx   # animated receipt, homepage signature element
    │   ├── pages/
    │   │   ├── Home.tsx
    │   │   ├── Demo.tsx          # upload + live estimate result
    │   │   └── About.tsx
    │   ├── api.ts                # calls the backend's /quotation endpoint
    │   ├── tokens.css            # design tokens (color, type, spacing)
    │   ├── App.tsx                # route definitions
    │   └── main.tsx
    ├── .env                       # VITE_API_BASE_URL
    └── index.html                 # loads Space Grotesk / Inter / IBM Plex Mono

---

## Running locally

    npm install
    npm run dev

By default this expects the backend at `http://localhost:8000` (set in `.env`). Update `VITE_API_BASE_URL` to point at a deployed backend, or leave it pointing at localhost while developing both repos side by side.

---

## Connecting to the backend

The only contract between this repo and `snapstock-backend` is the `/quotation` endpoint:

**Request** — `POST /quotation`, `multipart/form-data`, field name `image`

**Response**

    {
      "matched_items": [
        { "name": "string", "quantity": "string", "unit_price": 0, "line_total": 0 }
      ],
      "unmatched_items": [
        { "raw_text": "string", "reason": "string" }
      ],
      "total": 0,
      "stage": "string"
    }

Until the backend is deployed, the Demo page will show a friendly "backend not connected" message rather than failing silently.

---

## Deploying

Deploy on Vercel: import this repo, no build configuration needed beyond the default (Vite is auto-detected). Set `VITE_API_BASE_URL` as an environment variable in Vercel's project settings, pointed at the deployed backend URL — never commit the real backend URL into this repo's code.

---

## Roadmap

- [ ] Merchant-specific catalogs and pricing (currently matches against a shared/global catalog only)
- [ ] Excel upload as an alternative input to photo upload
- [ ] Authentication, once there's persistent per-merchant data worth protecting
- [ ] Multi-language handwriting support beyond what the vision model already handles out of the box
