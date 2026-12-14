# Worldwide Agentic Web

A browser-native, consent-first runtime for portable agent networks, based on MVP Profile 0.3.

## What works
- Public JSON network manifests and network definitions.
- Strict schema, front-agent, reference, duplicate-ID, and delegation-cycle validation.
- Browser-side execution with bounded depth, invocations, and wall-clock time.
- Site-default local demonstration router and optional OpenAI-compatible BYOK router.
- Peer discovery using the final URL path component as the exact network name.
- Per-origin consent for manifest and definition fetches, with manual redirect re-consent.
- Private context denied by default and filtered by explicit field allowlist.
- Inspectable topology, network JSON, policy summary, and execution trace.

## Deliberate MVP limits
MCP calls, arbitrary remote code, local write actions, persistent consent, signed publisher identity, and durable background jobs are not implemented. The UI and docs state these limits rather than implying unsupported capabilities.

## Development
Requires Node.js 22+.
```sh
npm ci
npm run dev
npm run typecheck
npm test
npm run build
```

## Deployment
GitHub Actions builds and deploys the static Vite application to GitHub Pages on pushes to `main`. Enable **Settings → Pages → Build and deployment → GitHub Actions** in the repository.

See [architecture](docs/ARCHITECTURE.md), [security model](docs/SECURITY.md), and [demo script](docs/DEMO-SCRIPT.md).
