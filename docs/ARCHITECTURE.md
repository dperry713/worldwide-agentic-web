# Architecture

Network definitions are public JSON, schema-validated before use. Execution happens in the caller's browser. The peer definition cannot supply a router object or access provider credentials. Inference is selected locally: deterministic site-default demo or user-configured OpenAI-compatible endpoint. Peer resolution derives the site base from the final network URL component, fetches the manifest, exact-matches the network name, resolves the definition, then validates it. Each unapproved origin requires consent. Cross-origin redirects hidden by browser security are rejected fail-closed; callers must use the canonical URL. Browser CORS is still required. Private context is deny-by-default and explicitly allowlisted.

## MVP boundaries

This initial increment does not execute arbitrary peer code, call remote MCP servers, or perform remote writes. It is a secure network-loading and orchestration foundation, not a claim of full MCP or cross-site action support.

## Hosting

Vite emits a static site. GitHub Actions deploys to GitHub Pages. Enable **Settings → Pages → Build and deployment → GitHub Actions** in the repository.
