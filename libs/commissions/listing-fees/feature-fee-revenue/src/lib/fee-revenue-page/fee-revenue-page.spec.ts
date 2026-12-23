import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ListingFeesSeed,
  provideListingFeesFakes,
} from '@marketplace/commissions/listing-fees/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { invoiceTitle } from '@marketplace/entities/invoice/model';
import {
  InvoiceRepositoryFake,
  invoiceMother,
} from '@marketplace/entities/invoice/testing';
import { Listing } from '@marketplace/entities/listing/model';
import { FeeRevenuePage } from '../fee-revenue-page/fee-revenue-page';

describe(FeeRevenuePage, () => {
  it('shows the newest', async () => {
    openPage({ invoices: [invoiceMother.build({ id: 'demo:3' })] });

    expect(
      (
        await screen.findAllByText(
          invoiceTitle(invoiceMother.build({ id: 'demo:3' })),
        )
      ).length,
    ).toBeGreaterThan(0);
  });

  it('counts what is in each state', async () => {
    openPage({ invoices: invoiceMother.list(3, { status: 'draft' }) });

    await expect
      .poll(() =>
        screen
          .getAllByText('Draft')
          .map((label) => label.closest('ds-stat')?.textContent)
          .join(' '),
      )
      .toContain('3');
  });

  it('says so when there is nothing yet', async () => {
    openPage({ invoices: [] });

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
      (await screen.findAllByText(invoiceTitle(invoiceMother.list(5)[0])))
        .length,
    ).toBeGreaterThan(0);
  });

  it('leads on to the other pages', async () => {
    openPage();

    expect(
      (await screen.findByRole('link', { name: /Listing fees/ })).getAttribute(
        'href',
      ),
    ).toBe('/wheels/commissions/listing-fees');
  });

  function openPage(seed: ListingFeesSeed = {}, refusal?: number) {
    TestBed.configureTestingModule({
      providers: [
        provideListingFeesFakes(seed),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const fake = TestBed.inject(InvoiceRepositoryFake);
    fake.refuse(refusal);
    TestBed.createComponent(FeeRevenuePage);
    return fake;
  }
});
