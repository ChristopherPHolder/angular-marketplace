import { TestBed } from '@angular/core/testing';
import {
  Router,
  provideRouter,
  withComponentInputBinding,
} from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { shipmentTitle } from '@marketplace/entities/shipment/model';
import {
  ShipmentRepositoryFake,
  shipmentMother,
} from '@marketplace/entities/shipment/testing';
import {
  FailedDeliveriesSeed,
  provideFailedDeliveriesFakes,
} from '@marketplace/fleet/failed-deliveries/testing';
import { FailedDeliveriesPage } from '../failed-deliveries-page/failed-deliveries-page';

describe(FailedDeliveriesPage, () => {
  it('shows what there is', async () => {
    const shipments = shipmentMother.list(3, { status: 'delayed' });
    await openPage({ shipments });

    expect(
      await screen.findByRole('heading', {
        level: 1,
        name: 'Failed deliveries',
      }),
    ).toBeInstanceOf(HTMLElement);
    expect(
      (await screen.findAllByText(shipmentTitle(shipments[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('finds by words, and keeps them in the address', async () => {
    await openPage({
      shipments: [
        shipmentMother.build({
          id: 'demo:1',
          trackingNumber: 'Lantern',
          status: 'delayed',
        }),
        shipmentMother.build({
          id: 'demo:2',
          trackingNumber: 'Compass',
          status: 'delayed',
        }),
      ],
    });
    await screen.findAllByText('Compass');

    await userEvent.type(screen.getByRole('searchbox'), 'lantern{Enter}');

    await expect.poll(() => screen.queryAllByText('Compass')).toEqual([]);
    expect((await screen.findAllByText('Lantern')).length).toBeGreaterThan(0);
    expect(TestBed.inject(Router).url).toContain('q=lantern');
  });

  it('says so when nothing fits, and shows everything again', async () => {
    await openPage(
      { shipments: shipmentMother.list(2, { status: 'delayed' }) },
      '?q=xyzzy',
    );

    await userEvent.click(
      await screen.findByRole('button', { name: 'Show everything' }),
    );

    await expect.poll(() => screen.queryByText('Nothing fits')).toBeNull();
    expect(TestBed.inject(Router).url).not.toContain('q=');
  });

  it('can be tried again when it fails', async () => {
    const shipments = shipmentMother.list(1, { status: 'delayed' });
    await openPage({ shipments }, '', 503);
    const again = await screen.findByRole('button', { name: 'Try again' });

    TestBed.inject(ShipmentRepositoryFake).refuse(undefined);
    await userEvent.click(again);

    expect(
      (await screen.findAllByText(shipmentTitle(shipments[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('does the same with several at once', async () => {
    await openPage({
      shipments: shipmentMother.list(2, { status: 'delayed' }),
    });

    await userEvent.click(
      await screen.findByRole('checkbox', { name: 'Choose all on this page' }),
    );
    await userEvent.click(
      await screen.findByRole('button', { name: 'Send it back (2)' }),
    );

    await expect
      .poll(() =>
        TestBed.inject(ShipmentRepositoryFake)
          .getShipments()
          .map(({ status }) => status),
      )
      .toEqual(['returned', 'returned']);
  });

  async function openPage(
    seed: FailedDeliveriesSeed,
    query = '',
    refusal?: number,
  ) {
    TestBed.configureTestingModule({
      providers: [
        provideFailedDeliveriesFakes(seed),
        provideApiClientFake(),
        provideRouter(
          [{ path: 'page', component: FailedDeliveriesPage }],
          withComponentInputBinding(),
        ),
      ],
    });
    TestBed.inject(ShipmentRepositoryFake).refuse(refusal);
    await RouterTestingHarness.create(`/page${query}`);
  }
});
