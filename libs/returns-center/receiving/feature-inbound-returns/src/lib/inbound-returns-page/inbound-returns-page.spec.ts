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
  ReceivingSeed,
  provideReceivingFakes,
} from '@marketplace/returns-center/receiving/testing';
import { InboundReturnsPage } from '../inbound-returns-page/inbound-returns-page';

describe(InboundReturnsPage, () => {
  it('shows what there is', async () => {
    const shipments = shipmentMother.list(3, { direction: 'return' });
    await openPage({ shipments });

    expect(
      await screen.findByRole('heading', { level: 1, name: 'Inbound returns' }),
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
          direction: 'return',
        }),
        shipmentMother.build({
          id: 'demo:2',
          trackingNumber: 'Compass',
          direction: 'return',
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
      { shipments: shipmentMother.list(2, { direction: 'return' }) },
      '?q=xyzzy',
    );

    await userEvent.click(
      await screen.findByRole('button', { name: 'Show everything' }),
    );

    await expect.poll(() => screen.queryByText('Nothing fits')).toBeNull();
    expect(TestBed.inject(Router).url).not.toContain('q=');
  });

  it('can be tried again when it fails', async () => {
    const shipments = shipmentMother.list(1, { direction: 'return' });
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
      shipments: shipmentMother.list(2, {
        direction: 'return',
        status: 'sent',
      }),
    });

    await userEvent.click(
      await screen.findByRole('checkbox', { name: 'Choose all on this page' }),
    );
    await userEvent.click(
      await screen.findByRole('button', { name: 'undefined (2)' }),
    );

    await expect
      .poll(() =>
        TestBed.inject(ShipmentRepositoryFake)
          .getShipments()
          .map(({ status }) => status),
      )
      .toEqual(['delayed', 'delayed']);
  });

  it('starts with the filters from the address', async () => {
    const [first, second] = shipmentMother.list(2, { direction: 'return' });
    await openPage(
      {
        shipments: [
          { ...first, status: 'preparing' },
          { ...second, status: 'sent' },
        ],
      },
      '?status=sent',
    );

    expect(
      (await screen.findAllByText(shipmentTitle(second))).length,
    ).toBeGreaterThan(0);
    expect(screen.queryAllByText(shipmentTitle(first))).toEqual([]);
  });

  async function openPage(seed: ReceivingSeed, query = '', refusal?: number) {
    TestBed.configureTestingModule({
      providers: [
        provideReceivingFakes(seed),
        provideApiClientFake(),
        provideRouter(
          [{ path: 'page', component: InboundReturnsPage }],
          withComponentInputBinding(),
        ),
      ],
    });
    TestBed.inject(ShipmentRepositoryFake).refuse(refusal);
    await RouterTestingHarness.create(`/page${query}`);
  }
});
