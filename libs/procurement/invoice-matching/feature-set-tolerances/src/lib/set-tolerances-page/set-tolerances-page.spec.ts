import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { provideInvoiceMatchingFakes } from '@marketplace/procurement/invoice-matching/testing';
import { SetTolerancesPage } from '../set-tolerances-page/set-tolerances-page';

describe(SetTolerancesPage, () => {
  it('starts with what was kept, and keeps what changed', async () => {
    const api = openPage();
    await screen.findByRole('button', { name: 'Save' });
    await fillInForm({
      'Price difference in percent': 5,
      'Highest amount that passes': 5,
    });
    await fillInForm({ 'Quantity difference in percent': 5 });
    await userEvent.click(await screen.findByRole('button', { name: 'Save' }));

    expect(
      await screen.findByText('Saved. New invoices are checked this way.'),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toMatchObject([
      { method: 'PUT', path: PATH, body: { priceDifferencePercent: 5 } },
    ]);
  });

  it('keeps the answers on the page when it can’t save them', async () => {
    const api = openPage();
    api.fail('PUT', PATH, 503);
    await screen.findByRole('button', { name: 'Save' });
    await fillInForm({
      'Price difference in percent': 5,
      'Highest amount that passes': 5,
    });
    await fillInForm({ 'Quantity difference in percent': 5 });
    await userEvent.click(await screen.findByRole('button', { name: 'Save' }));

    expect(
      await screen.findByText(
        'That didn’t work. Your answers are still here, so try it again.',
      ),
    ).toBeInstanceOf(HTMLElement);
  });

  it('can be tried again when it can’t load', async () => {
    const api = openPage((fake) => fake.fail('GET', PATH, 503));
    const again = await screen.findByRole('button', { name: 'Try again' });

    api.onGet(PATH, {});
    await userEvent.click(again);

    expect(await screen.findByRole('button', { name: 'Save' })).toBeInstanceOf(
      HTMLElement,
    );
  });

  const PATH =
    'markets/wheels/settings/procurement/invoice-matching/set-tolerances';

  function openPage(
    prepare: (api: ApiClientFake) => void = (api) => api.onGet(PATH, {}),
  ) {
    TestBed.configureTestingModule({
      providers: [
        provideInvoiceMatchingFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    prepare(api);
    TestBed.createComponent(SetTolerancesPage);
    return api;
  }
});
