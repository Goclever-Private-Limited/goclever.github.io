# goclever.github.io
Landing Site

## Local development (Bun)

This site uses [Bun](https://bun.sh) (>= 1.4.5) as the package manager and runtime.
The npm scripts run Astro on the Bun runtime (`bun --bun astro ...`), so a
system Node.js version is not required.

```sh
bun install          # install dependencies (uses bun.lock)
bun run dev          # start the dev server at http://localhost:4321
bun run dev --port 4322   # use another port if 4321 is busy
bun run build        # build the static site into dist/
bun run preview      # preview the production build
```

Astro 7 runs the dev server in the background when it detects an AI coding agent; stop it with
`bun --bun astro dev stop` (check it with `bun --bun astro dev status`).

Deployment to GitHub Pages (`.github/workflows/deploy.yml`) also builds with Bun.

## Linting and end-to-end tests

```sh
bun run lint               # oxlint (config: .oxlintrc.json), fails on warnings
bun run lint:fix           # apply safe autofixes
bun run test:e2e:install   # once: download headless Chromium for Playwright
bun run test:e2e           # headless Playwright suite in e2e/
bun run test:e2e:report    # open the last HTML report
```

`test:e2e` starts its own Astro dev server on port 4329 (the PayU demo checkout
is on in dev, so no real payment is attempted). To test a running site instead,
set `E2E_BASE_URL`, e.g. `E2E_BASE_URL=http://127.0.0.1:4321 bun run test:e2e`.

The suite covers page rendering for every section, title/OG/favicon metadata,
header and mobile navigation, booking-form validation, the full booking →
checkout → demo payment flow for all three services, and output escaping of
user-entered text. CI runs lint, build and e2e on every pull request
(`.github/workflows/ci.yml`).
