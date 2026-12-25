# entities-user

One library with these parts. Import each by its own path, such as `@marketplace/entities/user/model`.

- `model`: User. What it is: types and the rules that only need its own data.
- `contract`: User. What the app asks of whoever provides it.
- `data-access`: User. Loads, keeps and changes it.
- `ui`: User. How it looks.
- `testing`: User. Fakes and sample data for tests.
