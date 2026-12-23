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
  LabelsSeed,
  provideLabelsFakes,
} from '@marketplace/returns-center/labels/testing';
import { CostPerReturnWidget } from '../cost-per-return-widget/cost-per-return-widget';

const carriersInTest = [
  carrierMother.build({ id: 'demo:1', name: 'ParcelNow', onTime: 97 }),
  carrierMother.build({ id: 'demo:2', name: 'Greenline', onTime: 93 }),
  carrierMother.build({ id: 'demo:3', name: 'Roadrunner', onTime: 86 }),
];

describe(CostPerReturnWidget, () => {
  it('starts with the largest', async () => {
    mountCostPerReturn();

    const rows = await screen.findAllByRole('rowheader');
    expect(rows).toHaveLength(3);
    expect(rows[0].textContent).toContain('ParcelNow');
  });

  it('disappears when there is nothing to show', async () => {
    mountCostPerReturn({
      seed: { carriers: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('No carriers yet');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountCostPerReturn({ seed: { carriers: [] } });

    const words = await screen.findByText('No carriers yet');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountCostPerReturn({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  function mountCostPerReturn({
    seed = { carriers: carriersInTest },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: LabelsSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideLabelsFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(CarrierRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(CostPerReturnWidget);
    return repository;
  }
});
