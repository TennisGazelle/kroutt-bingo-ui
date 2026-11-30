# Kroutt Bingo UI

React + TypeScript + Vite host dashboard for Kroutt Bingo Night.

## Development

Install dependencies and start the Vite development server:

```bash
npm ci
npm run dev
```

The app runs at <http://localhost:3000>.

Run the test suite with `npm test`, or build the production bundle with
`npm run build`. The production bundle is written to `dist/`.

## GitHub Pages

Successful pushes to `master` are tested, built, and deployed automatically by
GitHub Actions. The intended production URL is
[https://kroutt.com](https://kroutt.com).

In the repository settings, set Pages to use **GitHub Actions** and set the
custom domain to `kroutt.com`. Enable HTTPS after DNS validation succeeds.
At the domain registrar, point the apex domain at GitHub Pages and add a
`www` CNAME pointing to the repository's GitHub Pages hostname.

## Agent docs

AI agents: start at [docs/ai/README.md](docs/ai/README.md).
