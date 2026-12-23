import { TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { screen, within } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  openJobWith,
  provideCareersFakes,
} from '@marketplace/company-site/careers/testing';
import { provideWidget } from '@marketplace/core/widgets/util';
import { Job } from '@marketplace/entities/job/model';
import { JobRepositoryFake } from '@marketplace/entities/job/testing';
import { OpenJobsWidget } from './open-jobs-widget';

const DAY = 86_400_000;
const inDays = (days: number) =>
  new Date(Date.now() + days * DAY).toISOString();

describe(OpenJobsWidget, () => {
  it('sorts jobs by team, and counts them', async () => {
    mountJobs();

    expect(await screen.findByText('3 jobs')).toBeInstanceOf(HTMLElement);
    const care = screen.getByRole('region', { name: 'Customer care' });
    expect(titlesIn(care)).toEqual(['Evening shift', 'Morning shift']);
  });

  it('shows one team, and all of them again', async () => {
    mountJobs();
    const team = await screen.findByRole('button', { name: 'Logistics 1' });

    await userEvent.click(team);
    expect(await screen.findByText('One job')).toBeInstanceOf(HTMLElement);
    expect(titlesIn(document.body)).toEqual(['Driver']);

    await userEvent.click(team);
    expect(await screen.findByText('3 jobs')).toBeInstanceOf(HTMLElement);
  });

  it('keeps what somebody looks for in the address', async () => {
    mountJobs();
    await screen.findByText('3 jobs');

    await userEvent.selectOptions(
      screen.getByRole('combobox', { name: 'City' }),
      'Eastmere',
    );

    expect(await screen.findByText('One job')).toBeInstanceOf(HTMLElement);
    expect(TestBed.inject(Router).url).toBe('/?city=Eastmere');
  });

  it('finds a job by what somebody can do', async () => {
    mountJobs();
    await screen.findByText('3 jobs');

    await userEvent.type(screen.getByRole('searchbox'), 'lorry');
    expect(await screen.findByText('One job')).toBeInstanceOf(HTMLElement);

    await userEvent.type(screen.getByRole('searchbox'), 'xyz');
    await screen.findByText('Nothing like that right now.');
    await userEvent.click(
      screen.getByRole('button', { name: 'Show all jobs' }),
    );

    expect(await screen.findByText('3 jobs')).toBeInstanceOf(HTMLElement);
  });

  it('only says how long is left when the last day is near', async () => {
    mountJobs([
      openJobWith({ id: 'demo:1', title: 'Soon', closesAt: inDays(2.5) }),
      openJobWith({ id: 'demo:2', title: 'Later', closesAt: inDays(40) }),
    ]);

    expect(await screen.findByText('3 days left to apply')).toBeInstanceOf(
      HTMLElement,
    );
    expect(screen.getAllByText(/left to apply/)).toHaveLength(1);
  });

  it('leaves out jobs whose last day is over', async () => {
    mountJobs([openJobWith({ id: 'demo:1', closesAt: inDays(-1) })]);

    expect(
      await screen.findByText(/We aren’t looking for anybody right now/),
    ).toBeInstanceOf(HTMLElement);
  });

  const titlesIn = (part: HTMLElement) =>
    within(part)
      .getAllByRole('link')
      .map((link) => link.textContent?.trim());

  function mountJobs(jobs: readonly Job[] = JOBS) {
    TestBed.configureTestingModule({
      providers: [provideCareersFakes(), provideWidget({})],
    });
    TestBed.inject(JobRepositoryFake).setJobs(jobs);
    TestBed.createComponent(OpenJobsWidget);
  }
});

const JOBS = [
  openJobWith({
    id: 'demo:1',
    title: 'Evening shift',
    team: 'care',
    city: 'Port Alder',
    skills: [],
    publishedAt: '2026-03-02T00:00:00Z',
  }),
  openJobWith({
    id: 'demo:2',
    title: 'Morning shift',
    team: 'care',
    city: 'Port Alder',
    skills: [],
    publishedAt: '2026-03-01T00:00:00Z',
  }),
  openJobWith({
    id: 'demo:3',
    title: 'Driver',
    team: 'logistics',
    city: 'Eastmere',
    skills: ['You may drive a lorry'],
    publishedAt: '2026-03-03T00:00:00Z',
  }),
];
