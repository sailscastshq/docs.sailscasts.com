---
title: Configuration
titleTemplate: Sails MCP
description: Configure Sails MCP's tool exposure, authentication and request limits.
next:
  text: Actions2 tools
  link: /sails-mcp/actions
editLink: true
---

# Configuration

Configure the hook in `config/mcp.js`. Restart after changing exposure.

| Field                   | Default   | Meaning                                                                |
| ----------------------- | --------- | ---------------------------------------------------------------------- |
| `enabled`               | `false`   | Explicitly enable the endpoint.                                        |
| `path`                  | `/mcp`    | Exact public path.                                                     |
| `mount`                 | `route`   | Automatic Sails route; `middleware` is available for a custom factory. |
| `tools`                 | `{}`      | Explicit Actions2 action map.                                          |
| `allowedHosts`          | `[]`      | Exact Host values, including nonstandard ports. Required when enabled. |
| `allowedOrigins`        | `[]`      | Exact browser origins including scheme and port.                       |
| `maxRequestBytes`       | 65,536    | Request-body bound.                                                    |
| `maxResponseBytes`      | 1,048,576 | Bound on serialized action responses or guarded factory callbacks.     |
| `timeoutMs`             | 15,000    | Request exchange, including authentication.                            |
| `maxConcurrentRequests` | 32        | HTTP exchanges and executing operation slots per process.              |

Limits must be positive safe integers. These are process-local resource bounds, not per-account quotas. Retain application rate limiting and configure your proxy and parser to bound bytes before parsing.

## Authentication

Set `'mcp/handle': 'is-mcp-authenticated'` (or an explicit array of named policies) in your existing `config/policies.js`. This is a reserved policy mapping for both route and middleware transports, not a blueprint or an additional public action. The hook uses the loaded Sails policy registry and runs that chain after transport guards. Missing, wildcard-only, boolean, empty, or unknown policy mappings fail closed at startup.

Your named server policy must validate credentials and set `req.mcp` before calling `next()`:

```js
req.mcp = {
  subject: 'verified-account-id',
  scopes: ['records:read']
}
```

The subject must be a nonempty string and scopes must be an array of strings. Your app validates the credential, resource audience, expiry, revocation and account binding. Honor `req.mcpSignal`. Missing or invalid principals fail closed, without exposing verifier exceptions. In Actions2 mode, the same policy chain verifies the transport bearer again and establishes ordinary request identity for the action's own policy checks.

Set a `challenge` string for the 401 `WWW-Authenticate` header (default `Bearer`). With OAuth, advertise your app's existing protected-resource metadata URL. The hook doesn't issue access tokens or implement the authorization server.

If your deployment must derive host, origin and challenge from existing trusted application configuration, provide the synchronous `getRequestPolicy({ sails })` callback. It returns `{ allowedHosts, allowedOrigins, challenge? }`; never derive that policy from client-provided headers. An unavailable or invalid policy fails closed.

## Actions versus a factory

Actions2 mode uses the same named authentication chain and the existing action policies. Use [Actions2 tools](/sails-mcp/actions) to configure the allowlist.

For an app-owned MCP server use `createServer({ sails, principal, response, McpServer })` with an empty `tools` map. These modes are mutually exclusive. See [server factories](/sails-mcp/server-factory).
