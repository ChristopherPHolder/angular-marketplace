import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { Carrier, carrierTitle } from '@marketplace/entities/carrier/model';
import {
  CarrierRepositoryFake,
  carrierMother,
} from '@marketplace/entities/carrier/testing';
import {
  FreightAuditSeed,
  provideFreightAuditFakes,
} from '@marketplace/shipping-desk/freight-audit/testing';
import { BillingAccuracyPage } from '../billing-accuracy-page/billing-accuracy-page';

describe(BillingAccuracyPage, () => {
  it('shows the newest', async () => {
    openPage({ carriers: [carrierMother.build({ id: 'demo:3' })] });

    expect(
      (
        await screen.findAllByText(
          carrierTitle(carrierMother.build({ id: 'demo:3' })),
        )
      ).length,
    ).toBeGreaterThan(0);
  });

  it('says so when there is nothing yet', async () => {
    openPage({ carriers: [] });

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
      (await screen.findAllByText(carrierTitle(carrierMother.list(5)[0])))
        .length,
    ).toBeGreaterThan(0);
  });

  it('leads on to the other pages', async () => {
    openPage();

    expect(
      (
        await screen.findByRole('link', { name: /Carrier invoices/ })
      ).getAttribute('href'),
    ).toBe('/wheels/shipping-desk/freight-audit');
  });

  function openPage(seed: FreightAuditSeed = {}, refusal?: number) {
    TestBed.configureTestingModule({
      providers: [
        provideFreightAuditFakes(seed),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const fake = TestBed.inject(CarrierRepositoryFake);
    fake.refuse(refusal);
    TestBed.createComponent(BillingAccuracyPage);
    return fake;
  }
});
