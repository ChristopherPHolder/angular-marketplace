import type { PaymentMethod } from '@marketplace/entities/payment/model';

/** Money goes back the way it came, and every way has its own pace. */
export interface RefundWay {
  readonly arrives: string;
  readonly takes: string;
}

const WAYS: Readonly<Record<PaymentMethod, RefundWay>> = {
  card: {
    arrives: 'It shows up on your card statement',
    takes: '3 to 5 working days',
  },
  'bank-transfer': {
    arrives: 'It is on the account you paid from',
    takes: '1 to 2 working days',
  },
  wallet: { arrives: 'It is back in your wallet', takes: 'A few minutes' },
  'gift-card': { arrives: 'It is back on the gift card', takes: 'At once' },
  installments: {
    arrives: 'Your next instalments are smaller',
    takes: 'With the next instalment',
  },
};

export function refundWayOf(method: PaymentMethod): RefundWay {
  return WAYS[method];
}
