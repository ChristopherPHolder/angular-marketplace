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
import { ChosenGreenWidget } from '../chosen-green-widget/chosen-green-widget';

describe(ChosenGreenWidget, () => {
  it('shows no more than the market wants', async () => {
    mountChosenGreen({ options: { count: 2 } });

    await screen.findAllByText(carrierMother.list(1)[0].name);
    expect(screen.queryByText(carrierMother.list(3)[2].name)).toBeNull();
  });

  it('leaves the heading to a tab around it', async () => {
    mountChosenGreen({ label: 'In a tab' });

    await screen.findAllByText(carrierMother.list(1)[0].name);
    expect(
      screen.queryByRole('heading', { name: 'Carriers in use' }),
    ).toBeNull();
  });

  it('disappears when there is nothing to show', async () => {
    mountChosenGreen({
      seed: { carriers: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('No carrier is active');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountChosenGreen({ seed: { carriers: [] } });

    const words = await screen.findByText('No carrier is active');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountChosenGreen({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountChosenGreen();

    expect(
      (await screen.findAllByText(carrierMother.list(1)[0].name)).length,
    ).toBeGreaterThan(0);
  });

  function mountChosenGreen({
    seed = { carriers: carrierMother.list(4, { status: 'active' }) },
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
    TestBed.createComponent(ChosenGreenWidget);
    return repository;
  }
});
