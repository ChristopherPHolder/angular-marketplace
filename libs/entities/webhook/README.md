# entities-webhook

One library with these parts. Import each by its own path, such as `@marketplace/entities/webhook/model`.

- `model`: Webhook. What it is: types and the rules that only need its own data.
- `contract`: Webhook. What the app asks of whoever provides it.
- `data-access`: Webhook. Loads, keeps and changes it.
- `ui`: Webhook. How it looks.
- `testing`: Webhook. Fakes and sample data for tests.
