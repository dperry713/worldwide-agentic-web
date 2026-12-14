# Demo script — under two minutes

Record yourself presenting; the project submission expects the entrant to personally explain the work.

**0:00–0:15 — Problem.** “Agent networks should be portable, but importing a remote network raises security questions: who controls execution, what data crosses boundaries, and whose model credentials are exposed?”

**0:15–0:35 — Local network.** “This workspace loads a public JSON network and validates it before execution. The graph shows the front agent and specialist. I can inspect the definition, policy, and trace.”

**0:35–0:55 — Run.** “I submit a request. It runs in this browser through the selected router. The default is a local demonstration router, so no model provider receives this request.”

**0:55–1:20 — Peer consent.** “A peer is resolved from its network URL. The runtime fetches its manifest and exact-matches the name. Before contacting an unapproved origin, it asks permission. Redirects are checked again. Peer data cannot replace the router or read its key.”

**1:20–1:40 — Security.** “Private context is denied by default. Only allowlisted fields can pass. Schemas, references, cycles, invocation count, delegation depth, and execution time are validated or bounded.”

**1:40–1:55 — Inference.** “The site default needs no credentials. A user can configure an OpenAI-compatible provider and BYOK; the key stays in page memory and is sent only to the chosen endpoint.”

**1:55–2:00 — Close.** “This is an inspectable foundation for a worldwide, user-controlled agent web.”
