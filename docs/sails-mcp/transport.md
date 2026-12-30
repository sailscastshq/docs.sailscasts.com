---
title: Transport and testing
titleTemplate: Sails MCP
description: Streamable HTTP compatibility, local verification and staging checks.
next:
  text: Hagfish example
  link: /sails-mcp/hagfish
editLink: true
---

# Transport and testing

Sails MCP uses the official TypeScript SDK and Node HTTP adapter, serving a single Streamable HTTP endpoint. It supports the [2026-07-28 protocol](https://modelcontextprotocol.io/specification/2026-07-28/basic/transports) and the SDK's stateless compatibility path for older 2025-era clients. The SDK owns negotiation, JSON-RPC parsing and response framing.

The hook serves POST exchanges, and the SDK handles GET/DELETE in the legacy stateless compatibility path. It does not add a separate legacy SSE endpoint, persisted protocol sessions, replay storage or an stdio server. Existing stdio packages can remain independently implemented.

## Verify the integration

Use an official client against a disposable loopback or TLS-enabled staging server:

1. Connect with a verified test principal and list only the intended tool surface.
2. Call an authorized action and verify canonical results.
3. Try the same operation with another tenant, missing scopes, invalid input and a revoked grant.
4. Test unfamiliar origins, invalid Host, malformed and oversized requests.
5. Verify write approvals, idempotency and timeout recovery for any enabled writes.

For hook development, run the package's tests:

```sh
npm ci --ignore-scripts
npm test
```

These tests use local synthetic requests. Add application-specific integration tests using your normal Sails test runner and synthetic accounts. Test actual UI and browser approval flows if your server exposes them; a successful tools/list call alone is not proof of end-to-end safety.

Before rollout, verify the exact released dependency and lockfile, deployed reverse-proxy behavior, authorization/resource discovery, supported host and client behavior, and effective resource limits.
