# sources-payment-provider

One library with these parts. Import each by its own path, such as `@marketplace/sources/payment-provider/connection`.

- [connection](connection/README.md): Talks to: Card payments and payouts, such as Stripe or Adyen.
- [payment](payment/README.md): Provides payment from payment provider. Runs on the server only.
- [payout](payout/README.md): Provides payout from payment provider. Runs on the server only.
- [invoice](invoice/README.md): Provides invoice from payment provider. Runs on the server only.
- [claim](claim/README.md): Provides claim from payment provider. Runs on the server only.
