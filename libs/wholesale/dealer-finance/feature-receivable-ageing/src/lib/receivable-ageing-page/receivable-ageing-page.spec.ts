import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { invoiceTitle } from '@marketplace/entities/invoice/model';
import {
  InvoiceRepositoryFake,
  invoiceMother,
} from '@marketplace/entities/invoice/testing';
import {
  DealerFinanceSeed,
  provideDealerFinanceFakes,
} from '@marketplace/wholesale/dealer-finance/testing';
import { ReceivableAgeingPage } from '../receivable-ageing-page/receivable-ageing-page';

describe(ReceivableAgeingPage, () => {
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
      (
        await screen.findByRole('link', { name: /Dealer accounts/ })
      ).getAttribute('href'),
    ).toBe('/wheels/wholesale/dealer-finance');
  });

  function openPage(seed: DealerFinanceSeed = {}, refusal?: number) {
    TestBed.configureTestingModule({
      providers: [
        provideDealerFinanceFakes(seed),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const fake = TestBed.inject(InvoiceRepositoryFake);
    fake.refuse(refusal);
    TestBed.createComponent(ReceivableAgeingPage);
    return fake;
  }
});
