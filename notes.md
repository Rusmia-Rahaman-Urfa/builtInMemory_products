### 3. `NOTES.md` (Route Ordering & Core Concepts for Review)

```markdown
# Engineering Notes: NestJS Products Module

## 1. Route Ordering Behavior
When `GET /products/:id` is declared before `GET /products/category/:category`, a request to `GET /products/category/jeans` gets swallowed by `GET /products/:id` (treating `"category"` as the `:id` parameter and triggering a `400 Bad Request` from `ParseIntPipe`), because NestJS evaluates routes sequentially in declaration order and matches the first parameterized pattern that fits the URL structure.

## 2. Core Building Blocks & Dependency Injection
* **Module (`@Module`)**: Organizes related controllers and providers into a cohesive feature boundary (`ProductsModule`) so NestJS knows how to resolve dependencies within that scope.
* **Controller (`@Controller`)**: Maps incoming HTTP requests (`GET`, `POST`, `PATCH`, `DELETE`), extracts params/query/body data, and delegates work to services without containing business logic.
* **Provider (`@Injectable`)**: Encapsulates business logic and data state (`ProductsService`) so it can be managed and injected by the NestJS IoC (Inversion of Control) container.
* **Dependency Injection (DI)**: Instead of manually instantiating `new ProductsService()` inside the controller (which creates tight coupling and makes unit testing hard), declaring `constructor(private readonly productsService: ProductsService)` instructs NestJS's IoC container to instantiate a singleton instance of `ProductsService` and inject it automatically at runtime.
* **Route Params vs. Query Params vs. Body**:
  * **Route Params (`@Param`)**: Identify a specific resource or sub-collection in the URL path (e.g., `/products/5` or `/products/category/jeans`).
  * **Query Params (`@Query`)**: Optional key-value pairs after `?` used for filtering, sorting, or pagination (e.g., `?category=jeans&inStock=true`).
  * **Request Body (`@Body`)**: Structured JSON payload sent in `POST`/`PATCH` requests containing data to create or modify a resource.