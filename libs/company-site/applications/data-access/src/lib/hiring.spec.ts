import { TestBed } from '@angular/core/testing';
import { provideHiringFakes } from '@marketplace/company-site/applications/testing';
import { RecordHistoriesFake } from '@marketplace/core/activity/testing';
import {
  JobApplicationRepositoryFake,
  jobApplicationMother,
} from '@marketplace/entities/job-application/testing';
import { Hiring } from './hiring';

const SCORE = { byName: '', score: 3 };

describe(Hiring, () => {
  it('keeps what an applicant reads with the application', async () => {
    const { hiring, histories, first } = setup();

    await hiring.decide(first(), {
      value: 'rejected',
      reason: 'The job is taken',
      words: 'Somebody was quicker.',
    });

    expect(first()).toMatchObject({
      status: 'rejected',
      reason: 'The job is taken',
    });
    expect(
      histories.entriesOf({ entities: 'job-applications', id: 'demo:1' }),
    ).toMatchObject([{ kind: 'said', text: 'Somebody was quicker.' }]);
  });

  it('replaces an opinion instead of adding another one', async () => {
    const { hiring, first } = setup();
    await hiring.score(first(), [
      { ...SCORE, byId: 'demo:3', about: 'Experience' },
      { ...SCORE, byId: 'demo:4', about: 'Experience' },
    ]);

    await hiring.score(first(), [
      { ...SCORE, byId: 'demo:3', about: 'Experience', score: 5 },
    ]);

    expect(first().scores?.map(({ byId, score }) => [byId, score])).toEqual([
      ['demo:4', 3],
      ['demo:3', 5],
    ]);
  });

  it('has interviews in the order they happen', async () => {
    const { hiring, first } = setup();
    const interview = {
      kind: 'phone',
      withId: 'demo:3',
      withName: '',
    } as const;

    await hiring.plan(first(), { ...interview, at: '2026-04-02T09:00:00Z' });
    await hiring.plan(first(), { ...interview, at: '2026-04-01T09:00:00Z' });
    await hiring.cancel(
      first(),
      first().interviews?.[1] ?? { ...interview, at: '' },
    );

    expect(first().interviews?.map(({ at }) => at)).toEqual([
      '2026-04-01T09:00:00Z',
    ]);
  });
});

function setup() {
  TestBed.configureTestingModule({
    providers: [
      provideHiringFakes({
        applications: [
          jobApplicationMother.build({
            id: 'demo:1',
            status: 'screening',
            interviews: [],
            scores: [],
          }),
        ],
      }),
    ],
  });
  return {
    hiring: TestBed.inject(Hiring),
    histories: TestBed.inject(RecordHistoriesFake),
    first: () =>
      TestBed.inject(JobApplicationRepositoryFake).getJobApplications()[0],
  };
}
