import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  CarrierRepositoryFake,
  carrierMother,
} from '@marketplace/entities/carrier/testing';
import {
  CarriersSeed,
  provideCarriersFakes,
} from '@marketplace/shipping-desk/carriers/testing';
import { ServiceOutagesWidget } from '../service-outages-widget/service-outages-widget';

describe(ServiceOutagesWidget, () => {
  it('shows no more than the market wants', async () => {
    mountServiceOutages({ options: { count: 2 } });

    // The list has an order of its own, so any two of them may be the ones shown.
    const names = [...new Set(carrierMother.list(4).map((one) => one.name))];
    const shown = () =>
      names.filter((name) => screen.queryAllByText(name).length).length;
    await expect.poll(shown).toBeGreaterThan(0);
    expect(shown()).toBeLessThanOrEqual(2);
  });

  it('leaves the heading to a tab around it', async () => {
    mountServiceOutages({ label: 'In a tab' });

    await screen.findAllByText(carrierMother.list(1)[0].name);
    expect(screen.queryByRole('heading', { name: 'Outages' })).toBeNull();
  });

  it('disappears when there is nothing to show', async () => {
    mountServiceOutages({
      seed: { carriers: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('All carriers work');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountServiceOutages({ seed: { carriers: [] } });

    const words = await screen.findByText('All carriers work');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountServiceOutages({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountServiceOutages();

    expect(
      (await screen.findAllByText(carrierMother.list(1)[0].name)).length,
    ).toBeGreaterThan(0);
  });

  function mountServiceOutages({
    seed = {
      carriers: carrierMother.list(4, { status: 'paused', maxWeight: 7 }),
    },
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
    TestBed.createComponent(ServiceOutagesWidget);
    return repository;
  }
});
