# Admin catalog cleanup

## What it checks

The admin no longer offers Color Images, and category creation exposes the Level 4 leaf option with its Level 3 parent selector.

## Workflow

One test logs in through a separate desktop admin context, confirms the Color Images menu item is absent, opens category creation, and selects Level 4 to check its parent field.

## Viewport

- Admin: 1280×720

## Data that must already exist

- Local API, database, and Redis are available
- Admin phone `09362712519`
- At least one Level 3 category exists for the parent selector

## Rows this run writes and does not delete

None. The scenario only reads admin catalog data.

## How to run this folder only

From `ecommerce_e2e`:

```bash
pnpm exec playwright test tests/admin-catalog-cleanup
```
