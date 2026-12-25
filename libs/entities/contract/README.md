# entities-contract

One library with these parts. Import each by its own path, such as `@marketplace/entities/contract/model`.

- `model`: Contract. What it is: types and the rules that only need its own data.
- `contract`: Contract. What the app asks of whoever provides it.
- `data-access`: Contract. Loads, keeps and changes it.
- `ui`: Contract. How it looks.
- `testing`: Contract. Fakes and sample data for tests.
