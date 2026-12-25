# entities-payment

One library with these parts. Import each by its own path, such as `@marketplace/entities/payment/model`.

- `model`: Payment. What it is: types and the rules that only need its own data.
- `contract`: Payment. What the app asks of whoever provides it.
- `data-access`: Payment. Loads, keeps and changes it.
- `ui`: Payment. How it looks.
- `testing`: Payment. Fakes and sample data for tests.
