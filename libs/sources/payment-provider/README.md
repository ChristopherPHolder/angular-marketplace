# sources-payment-provider

One library with these parts. Import each by its own path, such as `@marketplace/sources/payment-provider/connection`.

- `connection`: Talks to: Card payments and payouts, such as Stripe or Adyen.
- `payment`: Provides payment from payment provider. Runs on the server only.
- `payout`: Provides payout from payment provider. Runs on the server only.
- `invoice`: Provides invoice from payment provider. Runs on the server only.
- `claim`: Provides claim from payment provider. Runs on the server only.
