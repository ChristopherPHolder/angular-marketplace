import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  PaymentRepositoryFake,
  paymentMother,
} from '@marketplace/entities/payment/testing';
import {
  PremiumsSeed,
  providePremiumsFakes,
} from '@marketplace/insurance/premiums/testing';
import { CollectedShareWidget } from '../collected-share-widget/collected-share-widget';

describe(CollectedShareWidget, () => {
  it('adds up what counts', async () => {
    mountCollectedShare();
    const bar = await screen.findByRole('progressbar');

    await expect.poll(() => bar.getAttribute('aria-valuenow')).toBe('4');
  });

  it('disappears when there is nothing to show', async () => {
    mountCollectedShare({
      seed: { payments: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('No premiums billed');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountCollectedShare({ seed: { payments: [] } });

    const words = await screen.findByText('No premiums billed');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountCollectedShare({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  function mountCollectedShare({
    seed = { payments: paymentMother.list(4, { status: 'paid' }) },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: PremiumsSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        providePremiumsFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(PaymentRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(CollectedShareWidget);
    return repository;
  }
});
