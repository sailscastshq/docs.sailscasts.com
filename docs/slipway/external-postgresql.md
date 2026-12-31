---
title: External PostgreSQL
titleTemplate: Slipway
description: Connect, verify and back up an existing PostgreSQL database.
editLink: true
---

# External PostgreSQL

External PostgreSQL connects an existing database to a Slipway environment without provisioning or managing that database server. Existing managed PostgreSQL, MySQL, MongoDB and Redis services keep their current lifecycle and defaults.

## Connect and verify

An owner or administrator selects **External PostgreSQL** under **Add service**, names the connection, and enters a PostgreSQL URL. The normal form has a URL and TLS selection; a custom CA is under optional certificate settings. Select **Connect**, then **Verify connection** on the service page.

The service starts **Unverified**. Verification checks DNS/TCP access, the selected TLS policy, authentication, server version, and table/sequence read permissions from Slipway's client network. It reports **Reachable** or **Unreachable** with an actionable, credential-free error. Reachable records the last successful check; it is not continuous monitoring or a guarantee that a later dump will succeed. Row-level security, extensions, object ownership and concurrent database changes can still prevent a full dump. A successful backup confirms actual dump access.

Starting with Slipway 0.0.136, External PostgreSQL supports PostgreSQL 14–18. Logical backups of PostgreSQL 14–17 use PostgreSQL 17 client tools; backups of PostgreSQL 18 use PostgreSQL 18 tools. Client images are resolved to immutable Docker references. Existing managed service versions and upgrade policies are unchanged. External MySQL and MongoDB are not included. Verification needs Docker and access to the official PostgreSQL client image on first use.

## TLS and network access

Verified TLS (`verify-full`) is the default. The server hostname must match its certificate. Public roots use the client image's system CA bundle; paste a PEM CA for a provider using a private trust chain. Encryption without certificate verification (`require`) and plaintext (`disable`) require explicit acknowledgement. Use them only when appropriate for your trusted network.

Allow the **Slipway server's outbound address**, not your browser address, through the provider's database firewall. The client uses the `slipway` Docker network by default. Operators with custom routing can set `custom.externalDatabaseClientNetwork`. Private DNS and VPN routes must be reachable from that network. No inbound public database port is opened by this feature.

The URL accepts the `sslmode` and `channel_binding` parameters. Keep **Verify certificate and hostname** selected to strengthen a provider URL with `sslmode=require` to `verify-full`. Other TLS mode mismatches, repeated parameters and unknown URL options are rejected. An explicit `channel_binding=require` is retained in the deployed URL and enforced by Slipway's PostgreSQL client; it cannot be combined with plaintext. Other driver-specific options belong in application configuration. Connection fields cannot contain line breaks.

## Application connection

Slipway creates a managed secret environment variable: `DATABASE_URL` if unused, otherwise `<SERVICE_NAME>_URL`. Existing variables are preserved; a name collision is rejected. The saved URL is encrypted and replaced by a placeholder in environment and application page responses. Editing unrelated variables preserves the real connection on the server.

A supplied CA is also available as `<CONNECTION_VARIABLE>_CA_CERT`. **The application must configure its own database driver's TLS/CA support** using that value; verification configures Slipway's backup client, not arbitrary application libraries. Readiness recognizes a verified connection only when the effective runtime URL matches the verified URL. The application's normal startup and HTTP health checks still apply.

To rotate credentials, select **Edit connection**. Blank URL and CA fields retain their saved values. Moving away from verified TLS removes the custom CA. Every saved change resets verification; verify again and redeploy apps to apply the changed environment. Saving settings does not restart a running application.

## Neon

[Neon](https://neon.com/) provides hosted PostgreSQL without having to manage your own database server. You can connect a Neon database to Slipway just like any other external PostgreSQL service.

1. In the [Neon Console](https://console.neon.tech/), open your project, select **Connect**, choose your branch, database and role, and turn off connection pooling. Copy the direct connection URL.
2. In Slipway, open your environment and add an **External PostgreSQL** service. Name it (for example, `neon-db`) and paste the URL. A typical Neon URL looks like this (fictional credentials):

   ```text
   postgresql://app_role:REPLACE_ME@ep-example.us-east-2.aws.neon.tech/neondb?sslmode=require&channel_binding=require
   ```

3. Keep **Verify certificate and hostname** selected. Slipway strengthens `sslmode=require` to `verify-full` and retains `channel_binding=require`. No custom CA is normally needed. Select **Connect**, then **Verify connection**. When the service shows **Reachable**, Slipway has verified its connection to Neon.
4. Configure your app to read the generated `DATABASE_URL` (or its actual assigned variable). For example, install `sails-postgresql` and merge this into your Sails production configuration:

   ```js
   // config/env/production.js
   module.exports = {
     datastores: {
       default: {
         adapter: 'sails-postgresql',
         url: process.env.DATABASE_URL,
         ssl: { rejectUnauthorized: true }
       }
     },
     models: { migrate: 'safe' }
   }
   ```

   Redeploy your app and confirm it can query the database (for example, `SELECT 1`). The driver configuration above verifies Neon's certificate and hostname. To independently check the encrypted connection, inspect TLS on the application client or run `\conninfo` in a certificate-verified `psql` session. Neon terminates TLS at its proxy, so the backend's `pg_stat_ssl` view can report `false` even when the client connection uses TLS.

   **Driver note:** `sails-postgresql` 5.0.1 ignores URL query options through its pinned driver stack. Its explicit TLS configuration verifies the certificate and hostname, but does not enforce required channel binding. Slipway's own verification and backup client enforces `channel_binding=require`. If required by your app, use a driver that supports and enforces it.

For logical backups, use the direct connection and follow [Backups and recovery](#backups-and-recovery). See [Neon's secure connection guidance](https://neon.com/docs/connect/connect-securely) for more information.

## Backups and recovery

Configure [private backup storage](backup-storage.md), verify the connection, then create a manual backup. Enabled instance schedules also include reachable external PostgreSQL services. Both paths use the same private storage, checksums, size/time bounds and retention handling as managed backups.

Every dump runs in a temporary, non-root PostgreSQL client with the following safeguards:

- **Isolation:** An immutable image reference, a read-only root filesystem, dropped capabilities, and bounded CPU, memory and process count.
- **Credentials:** Streamed over stdin into private tmpfs files, never in command arguments or Docker environment values.
- **Containerized Slipway:** Works without a host bind mount of Slipway's temporary directory.
- **Output:** Backup output files are private and removed after processing.
- **Cleanup:** Cancellation, timeouts and size-limit failures remove the client. If Docker cleanup cannot be confirmed, the service retains a cleanup reference for the scheduler or next verification to retry.

Backups are PostgreSQL custom-format logical dumps of one database, not physical snapshots or point-in-time recovery. Provider roles, replication configuration and cluster-wide objects require separate recovery planning. Use a role that can read the required data; Slipway does not grant privileges.

**Restore into an external database is disabled in both UI and backend.** Recover through your provider or a reviewed `pg_restore` workflow into a separate database, verify its contents, and deliberately switch your application connection. Slipway does not expose stop, restart, upgrade, resource-limit or container-log controls for the external server. Removing the connection does not delete the provider database.
