---
title: Sails MCP
titleTemplate: Sailscasts
description: Expose explicitly selected Sails actions and existing MCP servers through authenticated Streamable HTTP.
next:
  text: Getting started
  link: /sails-mcp/getting-started
editLink: true
---

# Sails MCP

Turn a Sails application into an MCP server, without rebuilding your backend.

Sails MCP is the Sails-native hook for exposing tools over the [Model Context Protocol](https://modelcontextprotocol.io/). Clients discover and call explicitly selected actions, while the application keeps its own authentication, policies, validation and domain logic.

The hook has two intentionally separate modes:

- **Actions2:** select individual actions in `config/mcp.js`. Tool discovery and invocation use explicit grants; writes require a separate opt-in.
- **Existing MCP server:** supply an application-owned server factory to reuse the hook's authenticated HTTP transport with your carefully designed tools, resources and prompts.

Installing the hook exposes nothing by default. A new controller or route never becomes an MCP tool automatically.

::: warning Release status
The published `sails-hook-mcp@0.0.0` is a placeholder. These docs describe the working v0.0.1 release candidate. Wait for the working version to be published and verified before installing it from npm.
:::

## Why a Sails hook?

Mike McNeil's [Stackoverboard MCP hook](https://github.com/mikermcneil/stackoverboard/blob/main/api/hooks/mcp/index.js), demonstrated for Sailsconf 2026, illustrates a powerful idea: let Sails actions and their existing policy boundary drive an agent-facing interface. Sails MCP independently builds on this Sails-native architecture using an explicit default-deny exposure model and the official MCP SDK.

Start with [getting started](/sails-mcp/getting-started), or read about [security](/sails-mcp/security) and [porting an existing server](/sails-mcp/server-factory). The source code lives at [sailscastshq/sails-hook-mcp](https://github.com/sailscastshq/sails-hook-mcp).
