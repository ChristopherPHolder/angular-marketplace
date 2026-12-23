import { readJobApplication } from './read-job-application';
import {
  jobApplicationWords,
  selectJobApplications,
} from './select-job-applications';
import type { JobApplication } from './job-application';

const jobApplication: JobApplication = {
  id: 'demo:1',
  status: 'new',
  jobId: 'demo:1',
  jobName: 'Somebody',
  name: 'Tamsin Marsh',
  email: 'ada@mail.invalid',
  answers: [{ question: 'When could you start?', answer: 'In March' }],
  source: 'site',
  mayKeep: false,
  appliedAt: '2026-03-09T12:00:00Z',
  updatedAt: '2026-03-09T12:00:00Z',
  deleteAt: '2026-03-09T12:00:00Z',
};

describe(readJobApplication, () => {
  it('reads what we send, and nothing else', () => {
    expect(readJobApplication({ ...jobApplication, surprise: true })).toEqual(
      jobApplication,
    );
  });

  it('refuses it without jobId', () => {
    expect(
      readJobApplication({ ...jobApplication, jobId: undefined }),
    ).toBeUndefined();
    expect(
      readJobApplication({ ...jobApplication, status: 'made-up' }),
    ).toBeUndefined();
    expect(readJobApplication('a text')).toBeUndefined();
  });

  it('leaves out an optional part it does not understand', () => {
    expect(readJobApplication({ ...jobApplication, phone: Symbol() })).toEqual(
      jobApplication,
    );
  });
});

describe(selectJobApplications, () => {
  it('finds by words and exact values, in pages', () => {
    const others = [2, 3, 4].map((id) => ({
      ...jobApplication,
      id: `demo:${id}`,
    }));
    const all = [jobApplication, ...others];

    expect(jobApplicationWords(jobApplication)).toContain('Tamsin Marsh');
    expect(
      selectJobApplications(all, { text: 'tamsin', sort: '-id', pageSize: 3 }),
    ).toMatchObject({
      items: [{ id: 'demo:4' }, { id: 'demo:3' }, { id: 'demo:2' }],
      total: 4,
    });
    expect(
      selectJobApplications(all, { filters: { id: 'demo:3' } }).items,
    ).toEqual([others[1]]);
    expect(selectJobApplications(all, { text: 'zebra crossing' }).total).toBe(
      0,
    );
  });

  it('finds nobody by their email', () => {
    const one = { ...jobApplication, email: 'zebra-crossing' };

    expect(selectJobApplications([one], { text: 'zebra-crossing' }).total).toBe(
      0,
    );
  });

  it('finds nobody by their phone', () => {
    const one = { ...jobApplication, phone: 'zebra-crossing' };

    expect(selectJobApplications([one], { text: 'zebra-crossing' }).total).toBe(
      0,
    );
  });
});
