import { TestBed } from '@angular/core/testing';
import { JobRepository } from '@marketplace/entities/job/data-access';
import { isJobTaking } from '@marketplace/entities/job/model';
import { JobRepositoryFake } from '@marketplace/entities/job/testing';
import { openJobWith, provideCareersFakes } from './provide-careers-fakes';

describe(provideCareersFakes, () => {
  it('has jobs people can apply for', async () => {
    TestBed.configureTestingModule({ providers: [provideCareersFakes()] });
    TestBed.inject(JobRepositoryFake).setJobs([openJobWith({ id: 'demo:1' })]);

    const job = await TestBed.inject(JobRepository).get('demo:1');

    expect(isJobTaking(job)).toBe(true);
  });
});
