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
import { UnloggedDaysWidget } from '../unlogged-days-widget/unlogged-days-widget';

describe(UnloggedDaysWidget, () => {
  it('shows no more than the market wants', async () => {
    mountUnloggedDays({ options: { count: 2 } });

    // The list has an order of its own, so any two of them may be the ones shown.
    const names = [...new Set(timeEntryMother.list(4).map((one) => one.work))];
    const shown = () =>
      names.filter((name) => screen.queryAllByText(name).length).length;
    await expect.poll(shown).toBeGreaterThan(0);
    expect(shown()).toBeLessThanOrEqual(2);
  });

  it('leaves the heading to a tab around it', async () => {
    mountUnloggedDays({ label: 'In a tab' });

    await screen.findAllByText(timeEntryMother.list(1)[0].work);
    expect(
      screen.queryByRole('heading', { name: 'Still being recorded' }),
    ).toBeNull();
  });

  it('disappears when there is nothing to show', async () => {
    mountUnloggedDays({
      seed: { timeEntries: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('Every day is written down');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountUnloggedDays({ seed: { timeEntries: [] } });

    const words = await screen.findByText('Every day is written down');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountUnloggedDays({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountUnloggedDays();

    expect(
      (await screen.findAllByText(timeEntryMother.list(1)[0].work)).length,
    ).toBeGreaterThan(0);
  });

  function mountUnloggedDays({
    seed = {
      timeEntries: timeEntryMother.list(4, {
        status: 'running',
        startedAt: '2026-03-02T10:00:00Z',
      }),
    },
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
    TestBed.createComponent(UnloggedDaysWidget);
    return repository;
  }
});
