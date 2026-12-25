# entities-order

One library with these parts. Import each by its own path, such as `@marketplace/entities/order/model`.

- `model`: Order. What it is: types and the rules that only need its own data.
- `contract`: Order. What the app asks of whoever provides it.
- `data-access`: Order. Loads, keeps and changes it.
- `ui`: Order. How it looks.
- `testing`: Order. Fakes and sample data for tests.
