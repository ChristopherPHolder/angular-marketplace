import { readJob } from './read-job';
import { jobWords, selectJobs } from './select-jobs';
import type { Job } from './job';

const job: Job = {
  id: 'demo:1',
  status: 'draft',
  title: 'Warehouse lead',
  team: 'product',
  kind: 'full-time',
  workplace: 'on-site',
  level: 'starting',
  city: 'Eastmere',
  country: 'AT',
  summary: 'You make sure that every parcel leaves on the day it should.',
  about: 'You lead a team of eight and plan the week with them.',
  tasks: ['Plan the shifts'],
  skills: ['You like order'],
  offers: ['30 days off'],
  payFrom: { amount: 2000, currency: 'EUR' },
  payTo: { amount: 3600, currency: 'EUR' },
  hours: 16,
  questions: [
    {
      id: 'start',
      question: 'When could you start?',
      kind: 'text',
      required: false,
    },
  ],
  managerId: 'demo:1',
  managerName: 'Somebody',
  places: 1,
  applicants: 0,
};

describe(readJob, () => {
  it('reads what we send, and nothing else', () => {
    expect(readJob({ ...job, surprise: true })).toEqual(job);
  });

  it('refuses it without title', () => {
    expect(readJob({ ...job, title: undefined })).toBeUndefined();
    expect(readJob({ ...job, status: 'made-up' })).toBeUndefined();
    expect(readJob('a text')).toBeUndefined();
  });

  it('leaves out an optional part it does not understand', () => {
    expect(readJob({ ...job, startsAt: Symbol() })).toEqual(job);
  });
});

describe(selectJobs, () => {
  it('finds by words and exact values, in pages', () => {
    const others = [2, 3, 4].map((id) => ({ ...job, id: `demo:${id}` }));
    const all = [job, ...others];

    expect(jobWords(job)).toContain('Warehouse lead');
    expect(
      selectJobs(all, { text: 'warehouse', sort: '-id', pageSize: 3 }),
    ).toMatchObject({
      items: [{ id: 'demo:4' }, { id: 'demo:3' }, { id: 'demo:2' }],
      total: 4,
    });
    expect(selectJobs(all, { filters: { id: 'demo:3' } }).items).toEqual([
      others[1],
    ]);
    expect(selectJobs(all, { text: 'zebra crossing' }).total).toBe(0);
  });
});
