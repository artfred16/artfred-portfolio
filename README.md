# Artfred's portfolio

My portfolio site: the web apps I build at work and the apps I make myself.

**[Visit the site](https://artfred16.github.io/)** · [Download my apps](https://artfred16.github.io/releases/)

[![The home page of the portfolio](docs/home.jpg)](https://artfred16.github.io/)

## Built with

React, TypeScript, Vite, Tailwind CSS and wouter. It is a static site with no backend.

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
npx tsc          # type check
```

## Where things are

| Path | What is in it |
| --- | --- |
| `src/data/projects.ts` | Every project, with its text and pictures |
| `src/data/experience.ts` | Work history |
| `src/data/tech-stack.ts` | Languages and tools |
| `src/pages/`, `src/components/` | Pages and the parts they are made of |
| `public/images/` | Covers and screenshots |

Links use the hash form (`/#/projects/catsnip`), because GitHub Pages has no server to handle deep links.

## Publishing

A push to `main` builds the site and publishes it to [artfred16.github.io](https://github.com/artfred16/artfred16.github.io). Don't edit that repo by hand: each build replaces its files.

## License

**Proprietary — © 2026 Artfred Dela Cruz. All rights reserved.** This source is published for viewing and portfolio purposes only; no permission is granted to use, copy, modify, or distribute it without prior written consent. See [LICENSE](LICENSE).
