import type { CompanyRole } from '@marketplace/core/session/util';

/** What somebody may do with one part of the work. `partly` when it differs inside of it. */
export type JobLevel = 'none' | 'look' | 'change' | 'partly';

/** One part of the work in a shop, in words people there use. In English. */
export interface TeamJob {
  readonly id: string;
  readonly label: string;
  readonly about: string;
  /** Such as `selling.editor`, or `earnings` for all of that area. */
  readonly covers: readonly string[];
}

const JOBS: readonly TeamJob[] = [
  {
    id: 'listings',
    label: 'Listings',
    about: 'Write them, and change prices and stock',
    covers: ['selling.editor', 'selling.inventory', 'selling.repricing'],
  },
  {
    id: 'orders',
    label: 'Orders',
    about: 'Pack, send, take back and answer offers',
    covers: [
      'selling.sales',
      'selling.shipping',
      'selling.returns-received',
      'selling.offers-received',
    ],
  },
  {
    id: 'promotions',
    label: 'Promotions and ads',
    about: 'Lower prices for a while, and pay for more attention',
    covers: ['selling.promotions', 'advertising'],
  },
  {
    id: 'shop',
    label: 'The shop itself',
    about: 'What it looks like, and answers to reviews',
    covers: ['selling.shopfront', 'selling.reputation', 'selling.overview'],
  },
  {
    id: 'numbers',
    label: 'Numbers',
    about: 'Who looks, who buys and what sells',
    covers: ['insights'],
  },
  {
    id: 'money',
    label: 'Money',
    about: 'Payouts, fees and tax papers',
    covers: ['earnings'],
  },
  {
    id: 'team',
    label: 'Team and plan',
    about: 'Who works here, and what the market charges',
    covers: ['selling.team', 'selling.plans'],
  },
];

/** For what a market adds that nobody thought of here. */
const REST: TeamJob = {
  id: 'rest',
  label: 'Everything else',
  about: 'What this market has on top',
  covers: [],
};

const belongsTo = (permission: string, { covers }: TeamJob) =>
  covers.some((start) => permission.startsWith(`${start}.`));

const jobOf = (permission: string) =>
  JOBS.find((job) => belongsTo(permission, job)) ?? REST;

/** Only the jobs there are in this market. Its owner may do all of them. */
export function teamJobs(all: readonly string[]): readonly TeamJob[] {
  const used = new Set(all.map(jobOf));
  return [...JOBS, REST].filter((job) => used.has(job));
}

/** @param all what there is to do in this market */
export function jobLevel(
  permissions: readonly string[],
  job: TeamJob,
  all: readonly string[],
): JobLevel {
  const possible = partOf(all, job);
  const has = partOf(permissions, job);
  if (!has.length) return 'none';
  if (possible.every((one) => has.includes(one))) return 'change';
  const looks = possible.filter(isLook);
  const isLooking =
    has.every(isLook) && looks.every((one) => has.includes(one));
  return isLooking ? 'look' : 'partly';
}

/** The same role with more or less of one job. What belongs to others stays. */
export function withJob(
  permissions: readonly string[],
  job: TeamJob,
  level: Exclude<JobLevel, 'partly'>,
  all: readonly string[],
): readonly string[] {
  const others = permissions.filter((one) => jobOf(one).id !== job.id);
  if (level === 'none') return others;
  const possible = partOf(all, job);
  return [
    ...others,
    ...(level === 'look' ? possible.filter(isLook) : possible),
  ];
}

/** Whether somebody with these permissions can hand this role out, or change it. */
export function canGive(
  own: readonly string[],
  { permissions }: Pick<CompanyRole, 'permissions'>,
): boolean {
  return permissions.every((one) => own.includes(one));
}

const partOf = (permissions: readonly string[], job: TeamJob) =>
  permissions.filter((one) => jobOf(one).id === job.id);

const isLook = (permission: string) => permission.endsWith('.view');
