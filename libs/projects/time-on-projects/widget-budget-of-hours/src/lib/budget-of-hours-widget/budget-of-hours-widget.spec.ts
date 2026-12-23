import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  TimeEntryRepositoryFake,
  timeEntryMother,
} from '@marketplace/entities/time-entry/testing';
import {
  TimeOnProjectsSeed,
  provideTimeOnProjectsFakes,
} from '@marketplace/projects/time-on-projects/testing';
import { BudgetOfHoursWidget } from '../budget-of-hours-widget/budget-of-hours-widget';

describe(BudgetOfHoursWidget, () => {
  it('adds up what counts', async () => {
    mountBudgetOfHours();
    const bar = await screen.findByRole('progressbar');

    await expect.poll(() => bar.getAttribute('aria-valuenow')).toBe('4');
  });

  it('disappears when there is nothing to show', async () => {
    mountBudgetOfHours({
      seed: { timeEntries: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('No time was recorded');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountBudgetOfHours({ seed: { timeEntries: [] } });

    const words = await screen.findByText('No time was recorded');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountBudgetOfHours({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  function mountBudgetOfHours({
    seed = { timeEntries: timeEntryMother.list(4, { status: 'approved' }) },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: TimeOnProjectsSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideTimeOnProjectsFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(TimeEntryRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(BudgetOfHoursWidget);
    return repository;
  }
});
