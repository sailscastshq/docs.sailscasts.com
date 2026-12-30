---
title: Hagfish example
titleTemplate: Sails MCP
description: Lessons from porting an existing invoicing MCP server without rebuilding its domain logic.
editLink: true
---

# Hagfish example

[Hagfish](https://hagfish.app/) is an invoicing application for creators. Its existing [MCP integration](/hagfish/mcp) is a useful architecture model for a Sails app that already has carefully designed agent tools.

The hosted transport port is being tested locally. It maintains the application server factory rather than replacing the invoice workflow with automatic action discovery.

## Keep the application authoritative

Hagfish's invoicing logic belongs to Hagfish: find the correct client's account, validate invoice inputs, calculate amounts on the server and maintain the invoice and billing record. An MCP host should not become a second invoice engine.

Both ordinary and agent-facing operations go through this domain boundary. An invoice draft is different from sending it. Preview and approval must precede approval-capable paid or external operations, using the current invoice revision, intended recipient, cost and account.

## Reuse the transport, not the business logic

For a mature server with rich tools and UI resources, use the [application-owned server factory](/sails-mcp/server-factory). The hook owns the authenticated HTTP transport and its request lifecycle. The existing application-owned server keeps:

- Verified OAuth account and resource binding.
- Explicit tools, resource and scope definitions.
- Server-owned approvals, freshness and idempotency.
- Tenant-specific queries and authoritative accounting.
- Rich structured results and private UI data with minimal exposure.

The existing stdio package and application's OAuth routes are independent of the hosted migration.

In a disposable local test environment, verify the whole workflow, including draft review, cross-account and revoked credentials, changed or replayed approvals, rendering and double-billing prevention. The local port is not a statement that the new hook is deployed on Hagfish or approved for any particular app directory.

This is the practical extension of the Sails-native architecture demonstrated in Mike McNeil's [Stackoverboard](https://github.com/mikermcneil/stackoverboard): reuse the application's existing authorization and domain boundary, not a second implementation of it.
