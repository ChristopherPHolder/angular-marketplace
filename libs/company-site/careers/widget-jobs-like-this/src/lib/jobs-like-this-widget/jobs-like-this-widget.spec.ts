import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import {
  openJobWith,
  provideCareersFakes,
} from '@marketplace/company-site/careers/testing';
import { provideWidget } from '@marketplace/core/widgets/util';
import { JobRepositoryFake } from '@marketplace/entities/job/testing';
import { JobsLikeThisWidget } from './jobs-like-this-widget';

describe(JobsLikeThisWidget, () => {
  it('shows other open jobs of the same team', async () => {
    TestBed.configureTestingModule({
      providers: [
        provideCareersFakes(),
        provideWidget({ context: { jobId: 'demo:1' } }),
      ],
    });
    const care = { team: 'care', city: 'Eastmere', level: 'some' } as const;
    TestBed.inject(JobRepositoryFake).setJobs([
      openJobWith({ ...care, id: 'demo:1', title: 'Morning shift' }),
      openJobWith({ ...care, id: 'demo:2', title: 'Evening shift' }),
      openJobWith({ ...care, id: 'demo:3', title: 'Nights', status: 'filled' }),
      openJobWith({
        id: 'demo:4',
        title: 'Driver',
        team: 'logistics',
        city: 'Port Alder',
        level: 'senior',
      }),
    ]);
    TestBed.createComponent(JobsLikeThisWidget);

    await screen.findByRole('link', { name: 'Evening shift' });
    expect(screen.getAllByRole('link')).toHaveLength(1);
  });
});
