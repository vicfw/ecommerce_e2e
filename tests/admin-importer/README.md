# Admin importer

## What it checks

An admin can open the Importer page and see the source markup, sync controls, recent runs, and unresolved quarantine section.

## Workflow

One test logs in through a separate desktop admin context, opens **Importer**, and checks the source and main controls. It does not start a sync or change data.

## Viewport

- Admin: 1280×720

## Data that must already exist

- Local API, database, and Redis are available
- Admin phone `09362712519`
- Backend migrations have run; they provision an active Zooclick source with markup `30000`

## Rows this run writes and does not delete

None. The scenario only reads importer data.

## How to run this folder only

From `ecommerce_e2e`:

```bash
pnpm exec playwright test tests/admin-importer
```
