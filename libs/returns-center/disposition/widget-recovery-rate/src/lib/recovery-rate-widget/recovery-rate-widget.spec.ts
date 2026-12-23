import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  StockItemRepositoryFake,
  stockItemMother,
} from '@marketplace/entities/stock-item/testing';
import {
  DispositionSeed,
  provideDispositionFakes,
} from '@marketplace/returns-center/disposition/testing';
import { RecoveryRateWidget } from '../recovery-rate-widget/recovery-rate-widget';

describe(RecoveryRateWidget, () => {
  it('adds up what counts', async () => {
    mountRecoveryRate();
    const bar = await screen.findByRole('progressbar');

    await expect.poll(() => bar.getAttribute('aria-valuenow')).toBe('4');
  });

  it('disappears when there is nothing to show', async () => {
    mountRecoveryRate({
      seed: { stockItems: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('Nothing came back');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountRecoveryRate({ seed: { stockItems: [] } });

    const words = await screen.findByText('Nothing came back');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountRecoveryRate({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  function mountRecoveryRate({
    seed = { stockItems: stockItemMother.list(4, { status: 'available' }) },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: DispositionSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideDispositionFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(StockItemRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(RecoveryRateWidget);
    return repository;
  }
});
