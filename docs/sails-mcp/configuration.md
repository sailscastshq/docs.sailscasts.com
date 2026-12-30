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
| `tools`                 | `[]`      | Explicit Actions2 tool declarations.                                   |
| `allowedHosts`          | `[]`      | Exact Host values, including nonstandard ports. Required when enabled. |
| `allowedOrigins`        | `[]`      | Exact browser origins including scheme and port.                       |
| `maxRequestBytes`       | 65,536    | Request-body bound.                                                    |
| `maxResponseBytes`      | 1,048,576 | Bound on serialized action responses or guarded factory callbacks.     |
| `timeoutMs`             | 15,000    | Request exchange, including authentication.                            |
| `maxConcurrentRequests` | 32        | HTTP exchanges and executing operation slots per process.              |

Limits must be positive safe integers. These are process-local resource bounds, not per-account quotas. Retain application rate limiting and configure your proxy and parser to bound bytes before parsing.

## Authentication

`authenticate(req, { sails, signal })` is required when the hook is enabled. It returns a verified principal:

```js
{
  subject: 'verified-account-id',
  scopes: ['records:read']
  // additional trusted application context
}
```

The subject must be a nonempty string and scopes must be an array of strings. Your app validates the credential, resource audience, expiry, revocation and account binding. Honor the provided abort signal. An invalid principal becomes a 401, without exposing verifier details.

Set a `challenge` string for the 401 `WWW-Authenticate` header (default `Bearer`). With OAuth, advertise your app's existing protected-resource metadata URL. The hook doesn't issue access tokens or implement the authorization server.

If your deployment must derive host, origin and challenge from existing trusted application configuration, provide the synchronous `getRequestPolicy({ sails })` callback. It returns `{ allowedHosts, allowedOrigins, challenge? }`; never derive that policy from client-provided headers. An unavailable or invalid policy fails closed.

## Actions versus a factory

Actions2 mode requires `prepareRequest(req, res, principal, action)` to bind verified identity for existing action policies. Use [Actions2 tools](/sails-mcp/actions) to configure the allowlist.

For an app-owned MCP server use `createServer({ sails, principal, response, McpServer })` with an empty `tools` list. These modes are mutually exclusive. See [server factories](/sails-mcp/server-factory).
