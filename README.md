# Anchorforge Digital

Site for Anchorforge, the holding company behind Curblit and Northbound Hosting.
Built with Next.js (App Router, TypeScript) and deployed on Vercel.

## Stack

- Next.js 15 + React 19, TypeScript
- Self-hosted fonts via `next/font` (Switzer in `src/fonts`, Geist Mono)
- Design: Hallmark's Rim theme (tokens at the top of `src/app/globals.css`)
- Nodemailer contact form (Gmail SMTP), see `.env.example`
- One global stylesheet, `src/app/globals.css`

## Develop

```sh
bun install
bun run dev
```

## Build

```sh
bun run build
bun run start
```

## Environment variables

Copy `.env.example` and fill in the Gmail App Password (`GMAIL_APP_PASSWORD`).
`GMAIL_USER`, `CONTACT_TO`, and `MAIL_FROM` have sensible defaults.
