import {
  between,
  daysFromStart,
  motherOf,
  numbered,
  pick,
} from '@marketplace/core/kinds/testing';
import type { JobApplication } from '@marketplace/entities/job-application/model';

/** Believable applicants, the same every time. In a list every one is different. */
export const jobApplicationMother = motherOf<JobApplication>((n) => ({
  id: `demo:${n + 1}`,
  status: pick(
    [
      'offer',
      'new',
      'screening',
      'interview',
      'hired',
      'rejected',
      'withdrawn',
    ] as const,
    n,
  ),
  jobId: `demo:${(n % 7) + 1}`,
  jobName: pick(
    ['Warehouse lead', 'Product designer', 'Customer care, evenings'],
    n,
  ),
  name: numbered(['Tamsin Marsh', 'Jonah Okafor', 'Yara Reiter'], n),
  email: pick(
    ['ada@mail.invalid', 'milo@mail.invalid', 'noor@mail.invalid'],
    n,
  ),
  phone: n % 4 === 3 ? undefined : pick(['+00 555 0161', '+00 555 0162'], n),
  city:
    n % 4 === 3
      ? undefined
      : pick(
          [
            'Eastmere',
            'Northfield',
            'Lindenau',
            'Port Alder',
            'Westbrook',
            'Rivermouth',
            'Hollowdale',
            'Saint Orla',
          ],
          n,
        ),
  letter:
    n % 4 === 3
      ? undefined
      : pick(
          [
            'I have run a small workshop for six years and like it when things are in their place.',
          ],
          n,
        ),
  profile:
    n % 4 === 3 ? undefined : pick(['https://people.invalid/tamsin-marsh'], n),
  answers: Array.from({ length: 2 }, (_, index) => index + n).map((n) => ({
    question: pick(['When could you start?'], n),
    answer: pick(['In March', 'Yes'], n),
  })),
  source: pick(['site', 'friend', 'job-board', 'fair'] as const, n),
  interviews:
    n % 4 === 3
      ? undefined
      : Array.from({ length: 2 }, (_, index) => index + n).map((n) => ({
          at: daysFromStart(between(1, 14, n)),
          kind: pick(['phone', 'video', 'visit', 'trial'] as const, n),
          withId: `demo:${(n % 7) + 1}`,
          withName: pick(['Ada Field', 'Milo Brandt', 'Noor Vale'], n),
        })),
  scores:
    n % 4 === 3
      ? undefined
      : Array.from({ length: 2 }, (_, index) => index + n).map((n) => ({
          byId: `demo:${(n % 7) + 1}`,
          byName: pick(['Ada Field', 'Milo Brandt', 'Noor Vale'], n),
          about: pick(['Experience', 'Working together', 'Curiosity'], n),
          score: between(1, 9, n, 1),
          note: n % 4 === 3 ? undefined : pick(['Asked good questions'], n),
        })),
  reason:
    n % 4 === 3
      ? undefined
      : pick(['Somebody with more experience', 'Too far away'], n),
  mayKeep: n % 3 === 0,
  appliedAt: daysFromStart(between(-50, 0, n)),
  updatedAt: daysFromStart(between(-12, 0, n)),
  deleteAt: daysFromStart(between(30, 180, n)),
}));
