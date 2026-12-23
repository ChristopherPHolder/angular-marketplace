import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { carrierTitle } from '@marketplace/entities/carrier/model';
import {
  CarrierRepositoryFake,
  carrierMother,
} from '@marketplace/entities/carrier/testing';
import {
  CarriersSeed,
  provideCarriersFakes,
} from '@marketplace/shipping-desk/carriers/testing';
import { BestCarrierWidget } from '../best-carrier-widget/best-carrier-widget';

const carrier = carrierMother.build({ id: 'demo:1', status: 'active' });

describe(BestCarrierWidget, () => {
  it('leads to all about it', async () => {
    mountBestCarrier();

    const link = await screen.findByRole('link', { name: 'Open the carrier' });
    await expect
      .poll(() => link.getAttribute('href'))
      .toBe('/wheels/shipping-desk/carriers/carrier-profile/demo:1');
  });

  it('disappears when there is nothing to show', async () => {
    mountBestCarrier({
      seed: { carriers: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('No carrier is active');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountBestCarrier({ seed: { carriers: [] } });

    const words = await screen.findByText('No carrier is active');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountBestCarrier({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountBestCarrier();

    expect(
      (await screen.findAllByText(carrierTitle(carrier))).length,
    ).toBeGreaterThan(0);
  });

  function mountBestCarrier({
    seed = { carriers: [carrier] },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: CarriersSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideCarriersFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(CarrierRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(BestCarrierWidget);
    return repository;
  }
});
