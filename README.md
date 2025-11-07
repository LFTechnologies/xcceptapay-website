# XcceptaPay — Offline & Local XRPL Payments (BLE)

A polished Next.js site to present the project to XRPL Grants reviewers: problem, solution, architecture,
milestones, and an interactive demo.

## Tech

- Next.js (App Router, JS)
- Tailwind CSS (dark theme)
- Lucide icons

## Run locally

```bash
pnpm i   # or npm i / yarn
pnpm dev # or npm run dev
```

## Structure

- `/app` — App Router pages
- `/components` — shared UI
- `/app/api/contact` — demo contact endpoint

## Notes

- This is presentation-only. Wallet ops and BLE live in the mobile app. 
- Keep secrets in `.env.local` for prod integrations.
