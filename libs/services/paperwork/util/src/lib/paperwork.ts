/** Something an office has to do, and we take care of. */
export interface PaperworkJob {
  readonly id: string;
  readonly name: string;
  readonly price: number;
  /** Until the office is done, in working days. */
  readonly days: number;
  /** What we need for it. */
  readonly needs: readonly string[];
}

/** Made up, like everything that costs something in this demo. */
export const PAPERWORK_JOBS: readonly [PaperworkJob, ...PaperworkJob[]] = [
  {
    id: 'change-owner',
    name: 'Change the owner',
    price: 69,
    days: 3,
    needs: ['Your identity card', 'The sales contract', 'The papers it has'],
  },
  {
    id: 'register',
    name: 'Register it for the first time',
    price: 89,
    days: 5,
    needs: [
      'Your identity card',
      'The sales contract',
      'Proof that it is safe',
    ],
  },
  {
    id: 'take-off',
    name: 'Take it off the register',
    price: 39,
    days: 2,
    needs: ['Your identity card', 'The papers it has'],
  },
  {
    id: 'abroad',
    name: 'Papers for another country',
    price: 149,
    days: 10,
    needs: [
      'Your identity card',
      'The sales contract',
      'The papers it has',
      'The address it goes to',
    ],
  },
];

/** The one from an address, which people can change. The first one otherwise. */
export function paperworkJob(id: string | undefined): PaperworkJob {
  return PAPERWORK_JOBS.find((job) => job.id === id) ?? PAPERWORK_JOBS[0];
}
