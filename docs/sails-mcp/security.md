---
title: Security
titleTemplate: Sails MCP
description: Secure an MCP endpoint without bypassing Sails policies, application authorization or transactional approvals.
next:
  text: Transport and testing
  link: /sails-mcp/transport
editLink: true
---

# Security

An MCP endpoint is a new application interface. Treat it with the same care as an API.

- **Default deny.** Enable the endpoint deliberately. Select individual Actions2 tools or use a trusted application factory. Unknown and ungranted actions cannot be called just by guessing their names.
- **Authenticate every request.** Verify the intended audience/resource, expiry, revocation, account and grant binding using your existing authentication system.
- **Keep tenant checks authoritative.** Discoverability and scopes do not prove resource ownership. Bind the authenticated actor outside tool input and enforce it in policies and application services.
- **Validate Host and Origin exactly.** Use configured values, including ports and schemes as applicable, not the incoming request as a trust source.
- **Do not implicitly copy browser state.** The Actions2 route adapter does not forward caller cookies, sessions, arbitrary headers or route parameters.
- **Keep functions narrow.** The tool schema is a public contract, not an authorization system. Sails validation and application resource checks remain authoritative.

Only middleware mapped to an action (including its Sails policies) runs through internal action dispatch. A check attached solely to a previous Express route or reverse proxy is not automatically inherited. The hook does not implement OAuth consent or issue tokens. Keep your own issuer and [protected-resource metadata](https://modelcontextprotocol.io/specification/2026-07-28/basic/authorization).

## Effects and approvals

A declared `read` effect must truly be read-only. A write needs explicit selection, write opt-in and proper authorization. For a paid or externally consequential operation, approval belongs to the application and should bind the exact actor, current resource revision, intended recipient, cost and operation. A model-provided checkbox, annotation or `confirmed: true` is not authorization.

Keep existing durable idempotency keys, billing boundaries, rate limits and audit logs. Avoid automatic retries for operations whose outcome is uncertain. Redact credentials, sensitive exceptions, receipt tokens and customer data in model-visible results.

## Timeouts and limits

The hook bounds body handling, output, time and concurrent operations. It signals cancellation on disconnect or timeout; the application must cooperate with that signal. Work that ignores cancellation retains its execution slot until it settles. A timed-out write may have already committed, so reconcile durable status before retrying.

Use separate staging and disposable data when testing. Verify missing and wrong scopes, invalid/expired/revoked tokens, foreign records, unexpected input, stale or replayed approval, and request/response limits.
