import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen, within } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  DeliveryAreaRepositoryFake,
  deliveryAreaMother,
} from '@marketplace/entities/delivery-area/testing';
import {
  ZonesSeed,
  provideZonesFakes,
} from '@marketplace/shipping-desk/zones/testing';
import { ZoneDemandWidget } from '../zone-demand-widget/zone-demand-widget';

const deliveryAreasInTest = [
  deliveryAreaMother.build({ id: 'demo:1', name: 'City', leadDays: 1 }),
  deliveryAreaMother.build({ id: 'demo:2', name: 'Country', leadDays: 3 }),
  deliveryAreaMother.build({ id: 'demo:3', name: 'Islands', leadDays: 7 }),
];

describe(ZoneDemandWidget, () => {
  it('says which was the highest', async () => {
    mountZoneDemand();
    const highest = await screen.findByText('Highest');

    expect(highest.closest('div')?.textContent).toContain('Islands');
  });

  it('has every number in its table', async () => {
    mountZoneDemand();
    const table = within(await screen.findByRole('table', { name: 'Days' }));

    // One more for the head of the table.
    expect(table.getAllByRole('row')).toHaveLength(4);
  });

  it('disappears when there is nothing to show', async () => {
    mountZoneDemand({
      seed: { deliveryAreas: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('No zones yet');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountZoneDemand({ seed: { deliveryAreas: [] } });

    const words = await screen.findByText('No zones yet');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountZoneDemand({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  function mountZoneDemand({
    seed = { deliveryAreas: deliveryAreasInTest },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: ZonesSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideZonesFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(DeliveryAreaRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(ZoneDemandWidget);
    return repository;
  }
});
