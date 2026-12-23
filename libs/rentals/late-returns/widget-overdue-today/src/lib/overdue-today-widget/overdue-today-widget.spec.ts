import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  RentalRepositoryFake,
  rentalMother,
} from '@marketplace/entities/rental/testing';
import {
  LateReturnsSeed,
  provideLateReturnsFakes,
} from '@marketplace/rentals/late-returns/testing';
import { OverdueTodayWidget } from '../overdue-today-widget/overdue-today-widget';

describe(OverdueTodayWidget, () => {
  it('disappears when there is nothing to show', async () => {
    mountOverdueToday({
      seed: { rentals: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('Everything came back in time');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountOverdueToday({ seed: { rentals: [] } });

    const words = await screen.findByText('Everything came back in time');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountOverdueToday({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountOverdueToday();

    expect(
      (
        await screen.findAllByText(rentalMother.list(1)[0].assetName, {
          exact: false,
        })
      ).length,
    ).toBeGreaterThan(0);
  });

  function mountOverdueToday({
    seed = {
      rentals: rentalMother.list(4, {
        status: 'late',
        until: '2026-03-02T10:00:00Z',
      }),
    },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: LateReturnsSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideLateReturnsFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(RentalRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(OverdueTodayWidget);
    return repository;
  }
});
