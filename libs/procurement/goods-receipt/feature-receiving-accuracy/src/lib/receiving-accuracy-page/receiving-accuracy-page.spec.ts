import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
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
import { ReceivingAccuracyPage } from '../receiving-accuracy-page/receiving-accuracy-page';

describe(ReceivingAccuracyPage, () => {
  it('shows the newest', async () => {
    openPage({ shipments: [shipmentMother.build({ id: 'demo:3' })] });

    expect(
      (
        await screen.findAllByText(
          shipmentTitle(shipmentMother.build({ id: 'demo:3' })),
        )
      ).length,
    ).toBeGreaterThan(0);
  });

  it('counts what is in each state', async () => {
    openPage({ shipments: shipmentMother.list(3, { status: 'preparing' }) });

    await expect
      .poll(() =>
        screen
          .getAllByText('Being prepared')
          .map((label) => label.closest('ds-stat')?.textContent)
          .join(' '),
      )
      .toContain('3');
  });

  it('says so when there is nothing yet', async () => {
    openPage({ shipments: [] });

    expect(await screen.findByText('Nothing here yet')).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('can be tried again when it fails', async () => {
    const fake = openPage({}, 503);
    const again = await screen.findByRole('button', { name: 'Try again' });

    fake.refuse(undefined);
    await userEvent.click(again);

    expect(
      (await screen.findAllByText(shipmentTitle(shipmentMother.list(5)[0])))
        .length,
    ).toBeGreaterThan(0);
  });

  it('leads on to the other pages', async () => {
    openPage();

    expect(
      (
        await screen.findByRole('link', { name: /Expected receipts/ })
      ).getAttribute('href'),
    ).toBe('/wheels/procurement/goods-receipt');
  });

  function openPage(seed: GoodsReceiptSeed = {}, refusal?: number) {
    TestBed.configureTestingModule({
      providers: [
        provideGoodsReceiptFakes(seed),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const fake = TestBed.inject(ShipmentRepositoryFake);
    fake.refuse(refusal);
    TestBed.createComponent(ReceivingAccuracyPage);
    return fake;
  }
});
