import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  AbsenceRepositoryFake,
  absenceMother,
} from '@marketplace/entities/absence/testing';
import {
  AbsencesSeed,
  provideAbsencesFakes,
} from '@marketplace/staff/absences/testing';
import { DaysOffLeftWidget } from '../days-off-left-widget/days-off-left-widget';

describe(DaysOffLeftWidget, () => {
  it('adds up what counts', async () => {
    mountDaysOffLeft();
    const bar = await screen.findByRole('progressbar');

    await expect.poll(() => bar.getAttribute('aria-valuenow')).toBe('28');
  });

  it('disappears when there is nothing to show', async () => {
    mountDaysOffLeft({
      seed: { absences: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('You haven’t taken any days off yet');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountDaysOffLeft({ seed: { absences: [] } });

    const words = await screen.findByText('You haven’t taken any days off yet');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountDaysOffLeft({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  function mountDaysOffLeft({
    seed = {
      absences: absenceMother.list(4, {
        status: 'approved',
        from: '2026-03-02T00:00:00Z',
        until: '2026-03-08T00:00:00Z',
        userId: 'demo:1',
      }),
    },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: AbsencesSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideAbsencesFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
      ],
    });
    const repository = TestBed.inject(AbsenceRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(DaysOffLeftWidget);
    return repository;
  }
});
