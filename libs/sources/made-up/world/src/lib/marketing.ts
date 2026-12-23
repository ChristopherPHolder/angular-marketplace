import { Chance } from './chance';
import { JOB_WORDS, JobWords } from './job-words';
import { CITIES, City, personName } from './made-up-names';
import type { World, WorldPerson } from './world';

/** What a job is, whatever language it is written in. */
const JOB_FACTS = [
  ['logistics', 'full-time', 'on-site', 'senior', 3_200, 4_100, 38],
  ['product', 'full-time', 'hybrid', 'some', 3_900, 5_200, 38],
  ['care', 'part-time', 'remote', 'starting', 2_400, 2_900, 30],
  ['product', 'full-time', 'remote', 'some', 4_300, 5_900, 38],
  ['finance', 'full-time', 'hybrid', 'senior', 3_600, 4_600, 38],
  ['stores', 'part-time', 'on-site', 'starting', 2_300, 2_700, 24],
  ['marketing', 'full-time', 'hybrid', 'some', 3_500, 4_500, 38],
  ['people', 'part-time', 'hybrid', 'some', 3_300, 4_200, 28],
  ['logistics', 'apprenticeship', 'on-site', 'starting', 1_150, 1_400, 38],
  ['logistics', 'full-time', 'on-site', 'some', 2_900, 3_600, 38],
  ['product', 'temporary', 'remote', 'some', 4_100, 5_300, 38],
  ['marketing', 'part-time', 'remote', 'starting', 2_100, 2_400, 16],
] as const;
/** Two of them are being written, one waits and two are over. */
const JOB_STATUSES = [
  'open',
  'open',
  'open',
  'open',
  'open',
  'open',
  'open',
  'open',
  'open',
  'draft',
  'paused',
  'filled',
  'open',
  'open',
  'draft',
  'closed',
] as const;

/** The company has four places. */
const OFFICES = CITIES.slice(0, 4);

export interface WorldJob {
  readonly id: string;
  readonly name: string;
  readonly words: JobWords;
  readonly facts: (typeof JOB_FACTS)[number];
  readonly status: (typeof JOB_STATUSES)[number];
  readonly city: City;
  readonly managerId: string;
}

export interface WorldApplicant {
  readonly id: string;
  readonly name: string;
  readonly jobId: string;
  readonly status:
    | 'new'
    | 'screening'
    | 'interview'
    | 'offer'
    | 'hired'
    | 'rejected'
    | 'withdrawn';
  /** Days since they wrote. */
  readonly days: number;
}

/** What the company looks for, and who would like to work there. */
export interface MarketingWorld {
  readonly jobs: readonly WorldJob[];
  readonly applicants: readonly WorldApplicant[];
  nameOf(kind: MarketingKind, id: string): string | undefined;
}
export const MARKETING_KINDS = ['job', 'job-application'] as const;
export type MarketingKind = (typeof MARKETING_KINDS)[number];
export const isMarketingKind = (kind: string): kind is MarketingKind =>
  (MARKETING_KINDS as readonly string[]).includes(kind);

/** @param market its name, so the same market always gets the same */
export function makeMarketing(
  { language, people }: Pick<World, 'language' | 'people'>,
  market: string,
): MarketingWorld {
  const jobs = makeJobs(
    JOB_WORDS[language],
    people.filter(({ role }) => role === 'staff'),
  );
  const applicants = makeApplicants(
    jobs,
    new Chance(`${market}/marketing/applicants`),
  );
  const names: Readonly<Record<MarketingKind, ReadonlyMap<string, string>>> = {
    job: named(jobs),
    'job-application': named(applicants),
  };
  return { jobs, applicants, nameOf: (kind, id) => names[kind].get(id) };
}

function makeJobs(
  words: readonly JobWords[],
  staff: readonly WorldPerson[],
): readonly WorldJob[] {
  return JOB_STATUSES.map((status, index) => {
    const about = index % words.length;
    return {
      id: `demo:${index + 1}`,
      name: words[about].title,
      words: words[about],
      facts: JOB_FACTS[about],
      status,
      city: OFFICES[index % OFFICES.length],
      managerId: staff[index % staff.length].id,
    };
  });
}

/** None of them has an account: their names come after those of the people who do. */
function makeApplicants(
  jobs: readonly WorldJob[],
  chance: Chance,
): readonly WorldApplicant[] {
  const wanted = jobs.filter(({ status }) => status !== 'draft');
  return Array.from({ length: 84 }, (_, index) => {
    const job = wanted[index % wanted.length];
    const isOver = job.status === 'filled' || job.status === 'closed';
    const isHired = job.status === 'filled' && index < wanted.length;
    return {
      id: `demo:${index + 1}`,
      name: personName(index + 101),
      jobId: job.id,
      status: isHired
        ? 'hired'
        : isOver
          ? 'rejected'
          : chance.weighted({
              new: 5,
              screening: 4,
              interview: 3,
              offer: 1,
              rejected: 4,
              withdrawn: 1,
            }),
      days: isOver ? chance.between(40, 90) : chance.between(0, 34),
    };
  });
}

const named = (
  things: readonly { readonly id: string; readonly name: string }[],
) => new Map(things.map(({ id, name }) => [id, name]));
