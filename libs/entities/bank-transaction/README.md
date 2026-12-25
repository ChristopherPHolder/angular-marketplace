# entities-bank-transaction

One library with these parts. Import each by its own path, such as `@marketplace/entities/bank-transaction/model`.

- `model`: Bank transaction. What it is: types and the rules that only need its own data.
- `contract`: Bank transaction. What the app asks of whoever provides it.
- `data-access`: Bank transaction. Loads, keeps and changes it.
- `ui`: Bank transaction. How it looks.
- `testing`: Bank transaction. Fakes and sample data for tests.
