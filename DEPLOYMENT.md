# Cloudflare Pages Deployment

This repository is prepared for automatic deployment through Cloudflare Pages
Git integration.

## Cloudflare configuration

Connect the GitHub repository `aja-li/chiptuner.pages` and use:

```text
Production branch: main
Root directory: /
Build command: npm run build
Build output directory: dist
```

Add these build environment variables:

```text
NODE_VERSION=22.22.2
SITE_URL=https://<your-pages-project>.pages.dev
```

Replace `SITE_URL` with the final `pages.dev` URL assigned by Cloudflare. If a
custom domain is connected later, change `SITE_URL` to its canonical HTTPS URL
and redeploy.

Each push to `main` will build and publish the production site. Other branches
can be enabled for preview deployments in the Cloudflare Pages branch settings.

## Local checks

```sh
npm ci
npm run check
npm run build
npm run preview
```

The normal Astro build writes the static website to `dist`. The separate
`npm run build:chatgpt-sites` command only exists to retain compatibility with
the earlier ChatGPT Sites deployment.
