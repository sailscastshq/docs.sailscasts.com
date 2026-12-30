---
title: Getting started
titleTemplate: Sails MCP
description: Add one explicitly authorized MCP tool to your Sails application.
next:
  text: Configuration
  link: /sails-mcp/configuration
editLink: true
---

# Getting started

You need Node.js 22.12 or newer, Sails 1.5.x, and an application credential verifier. Development tests use Sails 1.5.18.

## Install

When the working version is verified on the [npm registry](https://www.npmjs.com/package/sails-hook-mcp), install it as an application dependency. For v0.0.1:

```sh
npm install --save-exact sails-hook-mcp@0.0.1
```

Do not substitute the historical placeholder version, 0.0.0. To evaluate an unreleased, trusted local checkout, install from its absolute path instead.

A normal Sails app automatically loads the package as the `mcp` hook. No additional registration is needed. Keep it disabled until your authorization mapping is ready.

## Select a tool

Create `config/mcp.js`:

```js
module.exports.mcp = {
  enabled: false,
  path: '/mcp',
  allowedHosts: ['app.example.com'],
  allowedOrigins: ['https://app.example.com'],

  async authenticate(req, { sails, signal }) {
    // Implement with your existing credential verifier.
    // Return { subject, scopes, ...trustedApplicationContext }.
    throw new Error('Configure the application MCP credential verifier')
  },

  prepareRequest(req, res, principal, action) {
    // Bind only the verified principal in the form your action policy expects.
    // The existing policy must still authorize the specific resource.
    throw new Error('Configure your trusted policy adapter')
  },

  tools: [
    {
      name: 'read_record',
      action: 'records/read',
      effect: 'read',
      scopes: ['records:read']
    }
  ]
}
```

This example fails closed. The two callbacks are deliberately application-owned, not functions the hook supplies.

An action identity such as `records/read` selects the corresponding Actions2 action (for example, `api/controllers/records/read.js`), not an HTTP route or a wildcard. Existing action policies and validation still run. Complete the verifier and policy mapping, then enable the hook in a disposable fixture first.

## Connect an MCP client

Use your MCP host's supported authentication flow. A developer smoke-check can use the official SDK with a token kept in a local secret environment:

```js
const {
  Client,
  StreamableHTTPClientTransport
} = require('@modelcontextprotocol/client')

async function smokeCheck() {
  const client = new Client(
    { name: 'mcp-smoke-check', version: '1' },
    { versionNegotiation: { mode: 'auto' } }
  )
  try {
    await client.connect(
      new StreamableHTTPClientTransport(
        new URL('https://app.example.com/mcp'),
        {
          requestInit: {
            headers: { Authorization: `Bearer ${process.env.MCP_ACCESS_TOKEN}` }
          }
        }
      )
    )
    console.log((await client.listTools()).tools.map((tool) => tool.name))
  } finally {
    await client.close()
  }
}
```

Install the client SDK only in the smoke-check project; it isn't needed by your app to serve MCP. Use HTTPS outside a loopback fixture. Check discovery, denied scopes and cross-account resource lookup before enabling any real writes.
