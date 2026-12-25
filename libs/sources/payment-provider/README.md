# sources-payment-provider

One library with these parts. Import each by its own path, such as `@marketplace/sources/payment-provider/claim`.

- `claim`: Provides claim from payment provider. Runs on the server only.
- `connection`: Talks to: Card payments and payouts, such as Stripe or Adyen.
- `invoice`: Provides invoice from payment provider. Runs on the server only.
- `payment`: Provides payment from payment provider. Runs on the server only.
- `payout`: Provides payout from payment provider. Runs on the server only.
