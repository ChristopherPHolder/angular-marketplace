import {
  between,
  daysFromStart,
  motherOf,
  numbered,
  pick,
  someOf,
} from '@marketplace/core/kinds/testing';
import type { SourceConnection } from '@marketplace/entities/source-connection/model';

/** Believable connected sources, the same every time. In a list every one is different. */
export const sourceConnectionMother = motherOf<SourceConnection>((n) => ({
  id: `demo:${n + 1}`,
  status: pick(['connected', 'setup', 'failing', 'off'] as const, n),
  name: numbered(['Our shop', 'Nightly file', 'Payments'], n),
  source: pick(['commerce-platform', 'dealer-feed', 'payment-provider'], n),
  marketId: `demo:${(n % 7) + 1}`,
  marketName: pick(['Alder Homes', 'Second Orbit', 'Harbour Goods'], n),
  provides: someOf(['listing', 'order', 'user', 'payment', 'review'], n),
  address: pick(['https://shop.invalid/api', 'https://files.invalid/feed'], n),
  keyHint: n % 4 === 3 ? undefined : pick(['Ends in 7f2a', 'Ends in c019'], n),
  schedule: pick(['live', 'hourly', 'nightly'] as const, n),
  items: between(10, 20000, n),
  successRate: between(70, 100, n),
  milliseconds: between(40, 1800, n),
  lastError:
    n % 4 === 3
      ? undefined
      : pick(['No answer in time', 'The key was refused'], n),
  lastRunAt: n % 4 === 3 ? undefined : daysFromStart(between(-2, 0, n)),
}));
