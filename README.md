# NestJS Products Module (In-Memory)

## Run
- Install deps: `npm install` (or `cmd /c "npm install"` in PowerShell if script execution is disabled).
- Start dev server: `npm run start:dev` (API: `http://localhost:3000`).
- Quality checks: `npm run test`, `npm run lint`, `npm run build`.

## Routes
- `GET /products` — List all products; supports optional combinable filters: `category`, `inStock`, `minPrice`, `maxPrice`.
- `GET /products/category/:category` — List products by category (returns `[]` when no match).
- `GET /products/:id` — Get one product by numeric ID (`400` if non-numeric, `404` if not found).
- `POST /products` — Create a product (validated DTO; returns `201`, `400` on missing/invalid fields).
- `PATCH /products/:id` — Partially update a product by ID (returns updated product, `404` if not found).
- `DELETE /products/:id` — Delete a product by ID (returns `204`, `404` if not found).

## Postman
- Import `postman/products-module.postman_collection.json` and run requests in order (1–16). Collection variable `baseUrl` defaults to `http://localhost:3000`.
