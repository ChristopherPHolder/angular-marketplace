import {
  between,
  daysFromStart,
  motherOf,
  numbered,
  pick,
} from '@marketplace/core/kinds/testing';
import type { AbuseReport } from '@marketplace/entities/abuse-report/model';

/** Believable reports, the same every time. In a list every one is different. */
export const abuseReportMother = motherOf<AbuseReport>((n) => ({
  id: `demo:${n + 1}`,
  status: pick(
    ['action-taken', 'open', 'investigating', 'dismissed'] as const,
    n,
  ),
  subjectText: numbered(
    ['A listing with copied pictures', 'A person who asks for money outside'],
    n,
  ),
  subject: pick(['listing', 'person', 'message', 'review'] as const, n),
  listingId: n % 4 === 3 ? undefined : `demo:${(n % 7) + 1}`,
  listingName:
    n % 4 === 3
      ? undefined
      : pick(
          ['Comet 3', 'Harbour loft', 'Orrin workbench', 'Fennel field kit'],
          n,
        ),
  reportedUserId: n % 4 === 3 ? undefined : `demo:${(n % 7) + 1}`,
  reportedUserName:
    n % 4 === 3
      ? undefined
      : pick(['Ada Field', 'Milo Brandt', 'Noor Vale'], n),
  reason: pick(
    ['fraud', 'prohibited', 'wrong-information', 'offensive', 'spam'] as const,
    n,
  ),
  description: pick(
    [
      'The same pictures are on three other listings.',
      'They want to be paid by gift card.',
    ],
    n,
  ),
  reportedById: `demo:${(n % 7) + 1}`,
  reportedByName: pick(['Ada Field', 'Milo Brandt', 'Noor Vale'], n),
  priority: pick(['low', 'normal', 'high'] as const, n),
  handledById: n % 4 === 3 ? undefined : `demo:${(n % 7) + 1}`,
  handledByName:
    n % 4 === 3
      ? undefined
      : pick(['Ada Field', 'Milo Brandt', 'Noor Vale'], n),
  decision:
    n % 4 === 3
      ? undefined
      : pick(['The listing was taken down.', 'Nothing wrong with it.'], n),
  reportedAt: daysFromStart(between(-60, 0, n)),
}));
