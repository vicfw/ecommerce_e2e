# Codex instructions for ecommerce_e2e

## Playwright scenarios

- This project tests the local storefront, API, and admin only. Never point tests at production.
- Keep each scenario in its own folder under `tests/`, with one spec and a neighboring `README.md`. Use one `test()` per scenario; do not split a scenario into serial tests.
- README sections must appear in this order: What it checks; Workflow; Viewport; Data that must already exist; Rows this run writes and does not delete; How to run this folder only.
- Storefront shopper flows use a 390×844 mobile viewport (under 768px wide). Admin flows use a separate browser context at least 1280px wide.
- `global-setup.ts` tops up seeded SKUs. Add shared test product slugs to `E2E_PRODUCT_SLUGS` in `tests/helpers`; do not rely on inventory left by earlier purchases.
- Prefer accessible role/name and label locators, then stable test IDs. Avoid brittle CSS selectors, sleeps, skipped assertions, manual Redis clears, or duplicate production logic in test helpers.
- Preserve the configured local services and Zibal stub behavior. Do not reuse a normal API server when the config requires the stub.
- When a test exposes an application bug (stale cache, wrong API response, missing validation, broken UI flow), fix it in the owning project (`ecommerce_backend`, `ecommerce_frontend`, or `ecommerce_admin`) and keep the scenario asserting real behavior. Ship the product fix with the scenario when it blocks the test; mention relevant product fixes in the scenario README.
- Do not add desktop storefront coverage unless this instruction is deliberately changed.
- Use the existing Playwright scripts and package manager; avoid unrelated dependency or lockfile changes.

## Workspace review

- When asked to review, inspect only uncommitted changes made in the current session across `ecommerce_admin`, `ecommerce_backend`, and `ecommerce_frontend`.
- Check each project's status and diff. Report bugs before cleanup findings, and apply focused fixes unless the user requested review only.
- Do not expand a review to unrelated pre-existing code.

## Safety and project hygiene

- Never update Git configuration, use destructive Git commands, skip hooks, or force-push. Do not commit secrets or `.env` files.
- Keep changes focused and preserve existing project conventions.
