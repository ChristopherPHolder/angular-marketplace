# entities-business-rule

One library with these parts. Import each by its own path, such as `@marketplace/entities/business-rule/model`.

- `model`: Business rule. What it is: types and the rules that only need its own data.
- `contract`: Business rule. What the app asks of whoever provides it.
- `data-access`: Business rule. Loads, keeps and changes it.
- `ui`: Business rule. How it looks.
- `testing`: Business rule. Fakes and sample data for tests.
