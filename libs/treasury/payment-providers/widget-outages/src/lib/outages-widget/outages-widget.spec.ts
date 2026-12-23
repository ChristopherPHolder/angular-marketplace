import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  PartnerRepositoryFake,
  partnerMother,
} from '@marketplace/entities/partner/testing';
import {
  PaymentProvidersSeed,
  providePaymentProvidersFakes,
} from '@marketplace/treasury/payment-providers/testing';
import { OutagesWidget } from '../outages-widget/outages-widget';

describe(OutagesWidget, () => {
  it('shows no more than the market wants', async () => {
    mountOutages({ options: { count: 2 } });

    await screen.findAllByText(partnerMother.list(1)[0].name);
    expect(screen.queryByText(partnerMother.list(3)[2].name)).toBeNull();
  });

  it('leaves the heading to a tab around it', async () => {
    mountOutages({ label: 'In a tab' });

    await screen.findAllByText(partnerMother.list(1)[0].name);
    expect(
      screen.queryByRole('heading', { name: 'Paused providers' }),
    ).toBeNull();
  });

  it('disappears when there is nothing to show', async () => {
    mountOutages({ seed: { partners: [] }, options: { whenEmpty: 'hide' } });

    const words = await screen.findByText('Every provider runs');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountOutages({ seed: { partners: [] } });

    const words = await screen.findByText('Every provider runs');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountOutages({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountOutages();

    expect(
      (await screen.findAllByText(partnerMother.list(1)[0].name)).length,
    ).toBeGreaterThan(0);
  });

  function mountOutages({
    seed = { partners: partnerMother.list(4, { status: 'paused' }) },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: PaymentProvidersSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        providePaymentProvidersFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(PartnerRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(OutagesWidget);
    return repository;
  }
});
