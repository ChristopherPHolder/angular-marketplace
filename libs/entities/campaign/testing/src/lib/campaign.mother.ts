import {
  between,
  daysFromStart,
  drawing,
  euros,
  motherOf,
  numbered,
  pick,
} from '@marketplace/core/kinds/testing';

import type { Campaign } from '@marketplace/entities/campaign/model';

/** Believable campaigns, the same every time. In a list every one is different. */
export const campaignMother = motherOf<Campaign>((n) => ({
  id: `demo:${n + 1}`,
  status: pick(
    ['running', 'draft', 'review', 'paused', 'rejected', 'ended'] as const,
    n,
  ),
  name: numbered(['Autumn push', 'New arrivals', 'Bring them back'], n),
  advertiserId: `demo:${(n % 7) + 1}`,
  advertiserName: pick(['Fennel & Finch', 'Harbour Supply', 'Studio Orrin'], n),
  goal: pick(['views', 'sales', 'messages', 'awareness'] as const, n),
  placement: pick(
    ['search-results', 'home', 'listing-page', 'email'] as const,
    n,
  ),
  listingIds: Array.from({ length: 3 }, (_, index) => `demo:${n + index + 1}`),
  promotionId: n % 4 === 3 ? undefined : `demo:${(n % 7) + 1}`,
  promotionName:
    n % 4 === 3
      ? undefined
      : pick(
          [
            'Welcome present',
            'Spring clearance',
            'Free delivery week',
            'For regulars',
          ],
          n,
        ),
  picture: n % 4 === 3 ? undefined : drawing(n),
  audience: pick(
    ['Everyone nearby', 'People who looked before', 'New members'],
    n,
  ),
  budget: n % 4 === 3 ? undefined : euros(between(50, 3000, n)),
  spent: n % 4 === 3 ? undefined : euros(between(0, 50, n)),
  impressions: n % 4 === 3 ? undefined : between(100, 90000, n),
  clicks: n % 4 === 3 ? undefined : between(2, 2500, n),
  sales: n % 4 === 3 ? undefined : between(0, 80, n),
  startsAt: daysFromStart(between(-60, 10, n)),
  endsAt: n % 4 === 3 ? undefined : daysFromStart(between(11, 60, n)),
}));
