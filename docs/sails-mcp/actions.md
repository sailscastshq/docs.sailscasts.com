---
title: Actions2 tools
titleTemplate: Sails MCP
description: Explicitly expose selected Sails Actions2 actions as scoped MCP tools.
next:
  text: Application-owned servers
  link: /sails-mcp/server-factory
editLink: true
---

# Actions2 tools

Sails MCP never scans your application and exposes every action. Each tool is an explicit declaration.

| Field         | Meaning                                                                           |
| ------------- | --------------------------------------------------------------------------------- |
| `name`        | Unique public MCP name (1–64 ASCII letters, digits, underscores or hyphens).      |
| `action`      | Exact lowercase Actions2 identity such as `records/read`.                         |
| `effect`      | Required, `read` or `write`.                                                      |
| `allowWrite`  | The literal `true` is required when declaring a write.                            |
| `scopes`      | Nonempty list; all listed scopes must be granted to discover and invoke the tool. |
| `description` | Optional; defaults to action metadata.                                            |
| `inputSchema` | Optional explicit closed JSON object schema.                                      |

## Input schemas

The hook derives simple string, number and boolean inputs, required fields, descriptions and `isIn` enumerations from Actions2 metadata. Complex inputs such as JSON, refs, arrays and dictionaries require an explicit schema. Use an explicit schema for bounds and nullable fields as well.

```js
{
  name: 'list_records',
  action: 'records/list',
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
```

Sails runs Actions2's own validation again, including application validators. Legacy controller functions and blueprints are not tool identities. The first release exposes Actions2, not arbitrary helpers or bare machine definitions; a standalone machine-to-tool adapter is a separate future integration.

## Writes

```js
{
  name: 'update_record',
  action: 'records/update',
  effect: 'write',
  allowWrite: true,
  scopes: ['records:write']
}
```

Classify actions by their **actual effects**, not their HTTP verbs or names. The hook cannot prove that an action is read-only. Write opt-in and a matching scope select the tool; they do not authorize a transaction or approve payment, sending, deletion or sharing.

## How invocation works

The hook dispatches validated arguments through Sails as a trusted internal POST with the exact allowlisted action identity. Your `prepareRequest` adapter maps the verified principal to the identity format the existing action policy expects. Policies still control access to data. No incoming cookies, bearer token, session, query parameters or proxy headers are forwarded implicitly. Route-only middleware is not inherited; adapt query input or essential authorization deliberately.

Output must be JSON. Unexpected action/policy failures are redacted; use the app's own authorization checks and audit trail. Test discovery and calls using a local fixture before enabling traffic.
