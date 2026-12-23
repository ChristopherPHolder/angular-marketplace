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
  GoodsReceiptSeed,
  provideGoodsReceiptFakes,
} from '@marketplace/procurement/goods-receipt/testing';
import { ExpectedReceiptsPage } from '../expected-receipts-page/expected-receipts-page';

describe(ExpectedReceiptsPage, () => {
  it('shows what there is', async () => {
    const shipments = shipmentMother.list(3, {});
    await openPage({ shipments });

    expect(
      await screen.findByRole('heading', {
        level: 1,
        name: 'Expected receipts',
      }),
    ).toBeInstanceOf(HTMLElement);
    expect(
      (await screen.findAllByText(shipmentTitle(shipments[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('finds by words, and keeps them in the address', async () => {
    await openPage({
      shipments: [
        shipmentMother.build({ id: 'demo:1', trackingNumber: 'Lantern' }),
        shipmentMother.build({ id: 'demo:2', trackingNumber: 'Compass' }),
      ],
    });
    await screen.findAllByText('Compass');

    await userEvent.type(screen.getByRole('searchbox'), 'lantern{Enter}');

    await expect.poll(() => screen.queryAllByText('Compass')).toEqual([]);
    expect((await screen.findAllByText('Lantern')).length).toBeGreaterThan(0);
    expect(TestBed.inject(Router).url).toContain('q=lantern');
  });

  it('says so when nothing fits, and shows everything again', async () => {
    await openPage({ shipments: shipmentMother.list(2, {}) }, '?q=xyzzy');

    await userEvent.click(
      await screen.findByRole('button', { name: 'Show everything' }),
    );

    await expect.poll(() => screen.queryByText('Nothing fits')).toBeNull();
    expect(TestBed.inject(Router).url).not.toContain('q=');
  });

  it('can be tried again when it fails', async () => {
    const shipments = shipmentMother.list(1, {});
    await openPage({ shipments }, '', 503);
    const again = await screen.findByRole('button', { name: 'Try again' });

    TestBed.inject(ShipmentRepositoryFake).refuse(undefined);
    await userEvent.click(again);

    expect(
      (await screen.findAllByText(shipmentTitle(shipments[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('starts with the filters from the address', async () => {
    const [first, second] = shipmentMother.list(2);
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

  async function openPage(
    seed: GoodsReceiptSeed,
    query = '',
    refusal?: number,
  ) {
    TestBed.configureTestingModule({
      providers: [
        provideGoodsReceiptFakes(seed),
        provideApiClientFake(),
        provideRouter(
          [{ path: 'page', component: ExpectedReceiptsPage }],
          withComponentInputBinding(),
        ),
      ],
    });
    TestBed.inject(ShipmentRepositoryFake).refuse(refusal);
    await RouterTestingHarness.create(`/page${query}`);
  }
});
