import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideCustomerPricesFakes } from '@marketplace/contract-pricing/customer-prices/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { ImportCustomerPricesPage } from '../import-customer-prices-page/import-customer-prices-page';

describe(ImportCustomerPricesPage, () => {
  it('sends what was filled in', async () => {
    const api = openPage();
    await fillInForm({
      'Link to the spreadsheet': 'https://harbour.example/file',
      Customer: 'Harbour',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Start the import' }),
    );

    expect(await screen.findByText('We are checking the rows.')).toBeInstanceOf(
      HTMLElement,
    );
    expect(api.writes).toMatchObject([
      {
        body: {
          kind: 'contract-pricing/customer-prices/import-customer-prices',
        },
      },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Start the import' }),
    );

    expect((await screen.findAllByText('Fill this in')).length).toBeGreaterThan(
      0,
    );
    expect(api.writes).toEqual([]);
  });

  it('keeps the answers when sending fails', async () => {
    const api = openPage();
    api.fail('POST', 'markets/wheels/requests', 503);
    await fillInForm({
      'Link to the spreadsheet': 'https://harbour.example/file',
      Customer: 'Harbour',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Start the import' }),
    );

    expect(
      await screen.findByText(
        'That didn’t work. Your answers are still here, so try it again.',
      ),
    ).toBeInstanceOf(HTMLElement);
  });

  function openPage() {
    TestBed.configureTestingModule({
      providers: [
        provideCustomerPricesFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(ImportCustomerPricesPage);
    return api;
  }
});
