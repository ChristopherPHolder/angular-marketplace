import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  BrokersSeed,
  provideBrokersFakes,
} from '@marketplace/cross-border/brokers/testing';
import {
  PartnerRepositoryFake,
  partnerMother,
} from '@marketplace/entities/partner/testing';
import { ShipmentsWithBrokerWidget } from '../shipments-with-broker-widget/shipments-with-broker-widget';

const partnersInTest = [
  partnerMother.build({ id: 'demo:1', name: 'Clearway', orders: 210 }),
  partnerMother.build({ id: 'demo:2', name: 'Portside', orders: 130 }),
  partnerMother.build({ id: 'demo:3', name: 'Alpen Customs', orders: 45 }),
];

describe(ShipmentsWithBrokerWidget, () => {
  it('starts with the largest', async () => {
    mountShipmentsWithBroker();

    const rows = await screen.findAllByRole('rowheader');
    expect(rows).toHaveLength(3);
    expect(rows[0].textContent).toContain('Clearway');
  });

  it('disappears when there is nothing to show', async () => {
    mountShipmentsWithBroker({
      seed: { partners: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('No brokers yet');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountShipmentsWithBroker({ seed: { partners: [] } });

    const words = await screen.findByText('No brokers yet');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountShipmentsWithBroker({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  function mountShipmentsWithBroker({
    seed = { partners: partnersInTest },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: BrokersSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideBrokersFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(PartnerRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(ShipmentsWithBrokerWidget);
    return repository;
  }
});
