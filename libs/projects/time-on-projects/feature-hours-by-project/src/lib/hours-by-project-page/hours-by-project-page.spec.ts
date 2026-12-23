import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { Project } from '@marketplace/entities/project/model';
import { timeEntryTitle } from '@marketplace/entities/time-entry/model';
import {
  TimeEntryRepositoryFake,
  timeEntryMother,
} from '@marketplace/entities/time-entry/testing';
import {
  TimeOnProjectsSeed,
  provideTimeOnProjectsFakes,
} from '@marketplace/projects/time-on-projects/testing';
import { HoursByProjectPage } from '../hours-by-project-page/hours-by-project-page';

describe(HoursByProjectPage, () => {
  it('shows the newest', async () => {
    openPage({ timeEntries: [timeEntryMother.build({ id: 'demo:3' })] });

    expect(
      (
        await screen.findAllByText(
          timeEntryTitle(timeEntryMother.build({ id: 'demo:3' })),
        )
      ).length,
    ).toBeGreaterThan(0);
  });

  it('counts what is in each state', async () => {
    openPage({ timeEntries: timeEntryMother.list(3, { status: 'running' }) });

    await expect
      .poll(() =>
        screen
          .getAllByText('Running')
          .map((label) => label.closest('ds-stat')?.textContent)
          .join(' '),
      )
      .toContain('3');
  });

  it('says so when there is nothing yet', async () => {
    openPage({ timeEntries: [] });

    expect(await screen.findByText('Nothing here yet')).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('can be tried again when it fails', async () => {
    const fake = openPage({}, 503);
    const again = await screen.findByRole('button', { name: 'Try again' });

    fake.refuse(undefined);
    await userEvent.click(again);

    expect(
      (await screen.findAllByText(timeEntryTitle(timeEntryMother.list(5)[0])))
        .length,
    ).toBeGreaterThan(0);
  });

  it('leads on to the other pages', async () => {
    openPage();

    expect(
      (await screen.findByRole('link', { name: /Project hours/ })).getAttribute(
        'href',
      ),
    ).toBe('/wheels/projects/time-on-projects');
  });

  function openPage(seed: TimeOnProjectsSeed = {}, refusal?: number) {
    TestBed.configureTestingModule({
      providers: [
        provideTimeOnProjectsFakes(seed),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const fake = TestBed.inject(TimeEntryRepositoryFake);
    fake.refuse(refusal);
    TestBed.createComponent(HoursByProjectPage);
    return fake;
  }
});
