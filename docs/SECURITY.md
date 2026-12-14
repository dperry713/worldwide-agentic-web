# Security model

## Enforced
- HTTPS peer transport; HTTP only for loopback development.
- Reject URL user-info; omit ambient cookies on peer requests.
- Consent before manifest and definition fetches. Redirects are blocked when the browser hides a cross-origin Location (opaque redirect), so callers must use the canonical peer URL.
- Strict schema, unique agent IDs, valid front agent and delegation references, cycle detection.
- Bounded depth, invocation count, and wall-clock duration.
- Private context withheld unless keys are explicitly allowlisted.
- Peer definitions cannot select or mutate the local router.
- BYOK key is held in page memory, not localStorage, and sent only in the Authorization header to the configured inference endpoint.
- No arbitrary code execution, remote MCP, or remote write actions.

## Limitations
Peer hosts must support browser CORS. Browser redirect behavior can vary by server and browser; deployments must be tested. BYOK credentials are intentionally disclosed to the configured provider and should be narrowly scoped. Agent instructions and peer content are untrusted; schema validity is not trust. Model output is not a verified business outcome.

## Not implemented
MCP discovery/calls, local registered actions and approval receipts, persistent origin-scoped consent controls, token budgets, signed publisher identity, durable jobs, and distributed tracing.
