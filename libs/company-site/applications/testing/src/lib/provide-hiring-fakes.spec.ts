import { TestBed } from '@angular/core/testing';
import { JobApplicationRepository } from '@marketplace/entities/job-application/data-access';
import { provideHiringFakes } from './provide-hiring-fakes';

describe(provideHiringFakes, () => {
  it('starts with people who applied for a job', async () => {
    TestBed.configureTestingModule({ providers: [provideHiringFakes()] });

    const { items } = await TestBed.inject(JobApplicationRepository).list();

    expect(items.map(({ jobId }) => jobId)).toEqual([
      'demo:1',
      'demo:1',
      'demo:1',
    ]);
  });
});
