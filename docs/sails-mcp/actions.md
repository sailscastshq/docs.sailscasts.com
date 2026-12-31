---
title: Actions
titleTemplate: Sails MCP
description: Explicitly expose selected Sails actions as scoped MCP tools.
next:
  text: Application-owned servers
  link: /sails-mcp/server-factory
editLink: true
---

# Actions

Sails MCP never scans your application and exposes every action. Each tool is an explicit declaration of a modern Sails action with its inputs and exits.

| Field         | Meaning                                                                                 |
| ------------- | --------------------------------------------------------------------------------------- |
| `name`        | Optional public name; defaults to action identity with slashes replaced by underscores. |
| Map key       | Exact lowercase action identity such as `records/read`.                                 |
| `effect`      | Required, `read` or `write`.                                                            |
| `allowWrite`  | The literal `true` is required when declaring a write.                                  |
| `scopes`      | Nonempty list; all listed scopes must be granted to discover and invoke the tool.       |
| `description` | Optional; defaults to action metadata.                                                  |
| `inputSchema` | Optional explicit closed JSON object schema.                                            |

## Input schemas

The hook derives simple string, number and boolean inputs, required fields, descriptions and `isIn` enumerations from action metadata. Complex inputs such as JSON, refs, arrays and dictionaries require an explicit schema. Use an explicit schema for bounds and nullable fields as well.

```js
module.exports.mcp = {
  tools: {
    'records/list': {
      name: 'list_records',
      effect: 'read',
      scopes: ['records:read'],
      inputSchema: {
        type: 'object',
        additionalProperties: false,
        properties: {
          after: { type: 'string' },
          limit: { type: 'integer', minimum: 1, maximum: 100 }
        }
      }
    }
  }
}
```

Sails runs the action's own validation again, including application validators. Legacy controller functions and blueprints are not tool identities. The first release exposes modern Sails actions, not arbitrary helpers or bare machine definitions; a standalone machine-to-tool adapter is a separate future integration.

## Writes

```js
module.exports.mcp = {
  tools: {
    'records/update': {
      name: 'update_record',
      effect: 'write',
      allowWrite: true,
      scopes: ['records:write']
    }
  }
}
```

Classify actions by their **actual effects**, not their HTTP verbs or names. The hook cannot prove that an action is read-only. Write opt-in and a matching scope select the tool; they do not authorize a transaction or approve payment, sending, deletion or sharing.

## How invocation works

The hook dispatches validated arguments through Sails as a trusted internal POST with the exact allowlisted action identity. The named `mcp/handle` policy verifies the transport bearer again and sets the request identity your action expects. The subject and required scopes must still match before the action's existing policy chain runs. No incoming cookies, browser session, query parameters or arbitrary headers are copied. Route-only middleware is not inherited.

Output must be JSON. Unexpected action/policy failures are redacted; use the app's own authorization checks and audit trail. Test discovery and calls using a local fixture before enabling traffic.
