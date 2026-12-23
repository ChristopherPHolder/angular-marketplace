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
  LowImpactDeliverySeed,
  provideLowImpactDeliveryFakes,
} from '@marketplace/sustainability/low-impact-delivery/testing';
import { SavedEmissionsWidget } from '../saved-emissions-widget/saved-emissions-widget';

describe(SavedEmissionsWidget, () => {
  it('names the groups and what they come to', async () => {
    mountSavedEmissions();

    expect((await screen.findAllByRole('rowheader')).length).toBeGreaterThan(0);
  });

  it('shows no more groups than the market wants', async () => {
    mountSavedEmissions({ options: { count: 1 } });

    expect(await screen.findAllByRole('rowheader')).toHaveLength(1);
  });

  it('disappears when there is nothing to show', async () => {
    mountSavedEmissions({
      seed: { carriers: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('There are no carriers');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountSavedEmissions({ seed: { carriers: [] } });

    const words = await screen.findByText('There are no carriers');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountSavedEmissions({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  function mountSavedEmissions({
    seed = { carriers: carrierMother.list(4) },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: LowImpactDeliverySeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideLowImpactDeliveryFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(CarrierRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(SavedEmissionsWidget);
    return repository;
  }
});
