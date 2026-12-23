import { TestBed } from '@angular/core/testing';
import {
  Router,
  provideRouter,
  withComponentInputBinding,
} from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { timeEntryTitle } from '@marketplace/entities/time-entry/model';
import {
  TimeEntryRepositoryFake,
  timeEntryMother,
} from '@marketplace/entities/time-entry/testing';
import {
  TimeOnProjectsSeed,
  provideTimeOnProjectsFakes,
} from '@marketplace/projects/time-on-projects/testing';
import { ProjectHoursPage } from '../project-hours-page/project-hours-page';

describe(ProjectHoursPage, () => {
  it('shows what there is', async () => {
    const timeEntries = timeEntryMother.list(3, {});
    await openPage({ timeEntries });

    expect(
      await screen.findByRole('heading', { level: 1, name: 'Project hours' }),
    ).toBeInstanceOf(HTMLElement);
    expect(
      (await screen.findAllByText(timeEntryTitle(timeEntries[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('finds by words, and keeps them in the address', async () => {
    await openPage({
      timeEntries: [
        timeEntryMother.build({ id: 'demo:1', work: 'Lantern' }),
        timeEntryMother.build({ id: 'demo:2', work: 'Compass' }),
      ],
    });
    await screen.findAllByText('Compass');

    await userEvent.type(screen.getByRole('searchbox'), 'lantern{Enter}');

    await expect.poll(() => screen.queryAllByText('Compass')).toEqual([]);
    expect((await screen.findAllByText('Lantern')).length).toBeGreaterThan(0);
    expect(TestBed.inject(Router).url).toContain('q=lantern');
  });

  it('says so when nothing fits, and shows everything again', async () => {
    await openPage({ timeEntries: timeEntryMother.list(2, {}) }, '?q=xyzzy');

    await userEvent.click(
      await screen.findByRole('button', { name: 'Show everything' }),
    );

    await expect.poll(() => screen.queryByText('Nothing fits')).toBeNull();
    expect(TestBed.inject(Router).url).not.toContain('q=');
  });

  it('can be tried again when it fails', async () => {
    const timeEntries = timeEntryMother.list(1, {});
    await openPage({ timeEntries }, '', 503);
    const again = await screen.findByRole('button', { name: 'Try again' });

    TestBed.inject(TimeEntryRepositoryFake).refuse(undefined);
    await userEvent.click(again);

    expect(
      (await screen.findAllByText(timeEntryTitle(timeEntries[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('does the same with several at once', async () => {
    await openPage({
      timeEntries: timeEntryMother.list(2, { status: 'recorded' }),
    });

    await userEvent.click(
      await screen.findByRole('checkbox', { name: 'Choose all on this page' }),
    );
    await userEvent.click(
      await screen.findByRole('button', { name: 'Approve (2)' }),
    );

    await expect
      .poll(() =>
        TestBed.inject(TimeEntryRepositoryFake)
          .getTimeEntries()
          .map(({ status }) => status),
      )
      .toEqual(['approved', 'approved']);
  });

  it('starts with the filters from the address', async () => {
    const [first, second] = timeEntryMother.list(2);
    await openPage(
      {
        timeEntries: [
          { ...first, status: 'running' },
          { ...second, status: 'recorded' },
        ],
      },
      '?status=recorded',
    );

    expect(
      (await screen.findAllByText(timeEntryTitle(second))).length,
    ).toBeGreaterThan(0);
    expect(screen.queryAllByText(timeEntryTitle(first))).toEqual([]);
  });

  async function openPage(
    seed: TimeOnProjectsSeed,
    query = '',
    refusal?: number,
  ) {
    TestBed.configureTestingModule({
      providers: [
        provideTimeOnProjectsFakes(seed),
        provideApiClientFake(),
        provideRouter(
          [{ path: 'page', component: ProjectHoursPage }],
          withComponentInputBinding(),
        ),
      ],
    });
    TestBed.inject(TimeEntryRepositoryFake).refuse(refusal);
    await RouterTestingHarness.create(`/page${query}`);
  }
});
