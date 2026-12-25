# entities-store

One library with these parts. Import each by its own path, such as `@marketplace/entities/store/model`.

- `model`: Store. What it is: types and the rules that only need its own data.
- `contract`: Store. What the app asks of whoever provides it.
- `data-access`: Store. Loads, keeps and changes it.
- `ui`: Store. How it looks.
- `testing`: Store. Fakes and sample data for tests.
