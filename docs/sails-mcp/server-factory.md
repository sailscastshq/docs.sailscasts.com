---
title: Application-owned servers
titleTemplate: Sails MCP
description: Preserve rich MCP tools, UI resources and domain authorization while reusing Sails MCP's hosted transport.
next:
  text: Security
  link: /sails-mcp/security
editLink: true
---

# Application-owned servers

If your Sails app already has an MCP server with detailed tools, resources, prompts or specialized approval flows, do not rewrite them as broad Actions2 exposure. Use the custom factory mode.

```js
module.exports.mcp = {
  enabled: false, // turn on after completing application auth and testing
  mount: 'route',
  path: '/mcp',
  allowedHosts: ['app.example.com'],
  allowedOrigins: ['https://app.example.com'],

  async authenticate(req, { sails, signal }) {
    // App-owned verifier: enforce audience, expiry, grant and actor binding.
    return sails.helpers.auth.verifyMcpRequest(
      req.headers.authorization,
      signal
    )
  },

  async createServer({ sails, principal, McpServer }) {
    const server = new McpServer({ name: 'my-app', version: '1.0.0' })
    if (principal.scopes.includes('profile:read')) {
      server.registerTool(
        'profile',
        { description: 'Read my profile' },
        async () => {
          const profile = await sails.helpers.profile.readOwn(principal.subject)
          return {
            content: [{ type: 'text', text: JSON.stringify(profile) }],
            structuredContent: profile
          }
        }
      )
    }
    return server
  }
}
```

The helper names illustrate your own authorized application operations, not helpers provided by Sails MCP. The factory receives the verified principal and cancellation signal, as well as the request-bound HTTP `response` and `McpServer` class. Return a new instance of the supplied class. Don't return a shared singleton.

**A custom factory owns the registration and authorization of every tool, resource and prompt.** The hook's Actions2 allowlist and per-tool scope checks apply only to Actions2 mode. In factory mode, retain app-level scope checks, tenant isolation, validation, data minimization, approval, idempotency and billing rules. Don't use external tool arguments as identity or confirmation.

The hook bounds standard registered tool, resource-read and prompt callbacks. Avoid bypassing those through low-level SDK handlers. A cancellation does not roll back an operation already committed; reconcile durable state and retry only with authorized idempotency keys.

## Use existing HTTP middleware

For an app that already owns a pre-parser endpoint, set `mount: 'middleware'`. It registers no additional public route.

In the app's existing middleware, delegate the exact endpoint:

```js
if (req.url.split('?')[0] === '/mcp') {
  return sails.hooks.mcp.handle(req, res)
}
return next()
```

The app must install this middleware in the correct HTTP order, before body parsing if using the raw-stream path. Do not mount two transports at the same URL. Disabled configuration or mismatched paths fail closed. Keep OAuth issuer, protected-resource discovery and specialized approval endpoints outside this handler. This mode doesn't configure application-wide CORS.
