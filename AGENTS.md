# AGENTS.md

This file provides guidance to coding agents working in this repository.

## What this is

FinContext MCP — a self-hosted MCP server giving an AI agent unified financial context for a Russian
SMB: live cash position across all bank accounts, payment status, cash-gap forecasting, and
statement-vs-books reconciliation. Client deploys it into their own Yandex Cloud via Terraform; bank/
accounting tokens stay in the client's Lockbox, never reach the developer. Stack: Yandex Cloud
Functions + API Gateway + YDB + Lockbox, JS. Proprietary product — base connectors free, Pro license
unlocks reconciliation/forecast/1C-Kontur/alerts, billed via YooKassa.

Full plan: `docs/PLAN.md`. Deploy + security model: `docs/DEPLOY.md`. Env vars/setup: `docs/SETUP.md`.

## How to run it

Terraform deploy from `infra/` into the client's Yandex Cloud — see `docs/DEPLOY.md` and
`docs/SETUP.md` for the full walkthrough. A frozen-fixture demo (no real tokens needed) is served at
`GET /` / `POST /demo` using `src/demo-data.json`.

## Model / harness default

See `~/dev/ROUTING.md`. Personal project → opencode (`big-pickle`) by default.

## Gotchas

Security-sensitive by design — bank/accounting tokens are read-only and client-side only. Never
introduce a path that sends those tokens or derived financial data back to a developer-controlled
endpoint.
