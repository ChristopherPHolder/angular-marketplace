import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { provideBillingRunsFakes } from '@marketplace/recurring/billing-runs/testing';
import { RerunFailedInvoicesPage } from '../rerun-failed-invoices-page/rerun-failed-invoices-page';

describe(RerunFailedInvoicesPage, () => {
  it('sends what was filled in', async () => {
    const api = openPage();
    await fillInForm({ 'Run reference': 'Harbour' });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Run them again' }),
    );

    expect(await screen.findByText('They are running again.')).toBeInstanceOf(
      HTMLElement,
    );
    expect(api.writes).toMatchObject([
      { body: { kind: 'recurring/billing-runs/rerun-failed-invoices' } },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Run them again' }),
    );

    expect((await screen.findAllByText('Fill this in')).length).toBeGreaterThan(
      0,
    );
    expect(api.writes).toEqual([]);
  });

  it('keeps the answers when sending fails', async () => {
    const api = openPage();
    api.fail('POST', 'markets/wheels/requests', 503);
    await fillInForm({ 'Run reference': 'Harbour' });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Run them again' }),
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
        provideBillingRunsFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(RerunFailedInvoicesPage);
    return api;
  }
});
