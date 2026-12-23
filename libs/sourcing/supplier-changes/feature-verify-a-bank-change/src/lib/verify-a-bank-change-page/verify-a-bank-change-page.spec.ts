import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { provideSupplierChangesFakes } from '@marketplace/sourcing/supplier-changes/testing';
import { VerifyABankChangePage } from '../verify-a-bank-change-page/verify-a-bank-change-page';

describe(VerifyABankChangePage, () => {
  it('sends what was filled in', async () => {
    const api = openPage();
    await fillInForm({
      Supplier: 'Harbour',
      'Who did you call?': 'Harbour',
      'Called on': '2026-04-02',
      Result: 'Confirmed',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Save the check' }),
    );

    expect(
      await screen.findByText(
        'Saved. The new account applies only if it passed.',
      ),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toMatchObject([
      { body: { kind: 'sourcing/supplier-changes/verify-a-bank-change' } },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Save the check' }),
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
      Supplier: 'Harbour',
      'Who did you call?': 'Harbour',
      'Called on': '2026-04-02',
      Result: 'Confirmed',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Save the check' }),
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
        provideSupplierChangesFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(VerifyABankChangePage);
    return api;
  }
});
