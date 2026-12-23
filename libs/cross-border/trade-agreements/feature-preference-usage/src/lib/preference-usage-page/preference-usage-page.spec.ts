import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import {
  TradeAgreementsSeed,
  provideTradeAgreementsFakes,
} from '@marketplace/cross-border/trade-agreements/testing';
import { supplierTitle } from '@marketplace/entities/supplier/model';
import {
  SupplierRepositoryFake,
  supplierMother,
} from '@marketplace/entities/supplier/testing';
import { PreferenceUsagePage } from '../preference-usage-page/preference-usage-page';

describe(PreferenceUsagePage, () => {
  it('shows the newest', async () => {
    openPage({ suppliers: [supplierMother.build({ id: 'demo:3' })] });

    expect(
      (
        await screen.findAllByText(
          supplierTitle(supplierMother.build({ id: 'demo:3' })),
        )
      ).length,
    ).toBeGreaterThan(0);
  });

  it('says so when there is nothing yet', async () => {
    openPage({ suppliers: [] });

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
      (await screen.findAllByText(supplierTitle(supplierMother.list(5)[0])))
        .length,
    ).toBeGreaterThan(0);
  });

  it('leads on to the other pages', async () => {
    openPage();

    expect(
      (
        await screen.findByRole('link', { name: /Origin declarations/ })
      ).getAttribute('href'),
    ).toBe('/wheels/cross-border/trade-agreements');
  });

  function openPage(seed: TradeAgreementsSeed = {}, refusal?: number) {
    TestBed.configureTestingModule({
      providers: [
        provideTradeAgreementsFakes(seed),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const fake = TestBed.inject(SupplierRepositoryFake);
    fake.refuse(refusal);
    TestBed.createComponent(PreferenceUsagePage);
    return fake;
  }
});
