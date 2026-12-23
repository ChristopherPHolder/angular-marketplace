import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { provideFraudPaymentsFakes } from '@marketplace/treasury/fraud-payments/testing';
import { WriteAPaymentRulePage } from '../write-a-payment-rule-page/write-a-payment-rule-page';

describe(WriteAPaymentRulePage, () => {
  it('sends what was filled in', async () => {
    const api = openPage();
    await fillInForm({ 'Name of the rule': 'Harbour', Action: 'Flag' });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Submit the rule' }),
    );

    expect(
      await screen.findByText('The rule is up for review.'),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toMatchObject([
      { body: { kind: 'treasury/fraud-payments/write-a-payment-rule' } },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Submit the rule' }),
    );

    expect((await screen.findAllByText('Fill this in')).length).toBeGreaterThan(
      0,
    );
    expect(api.writes).toEqual([]);
  });

  it('keeps the answers when sending fails', async () => {
    const api = openPage();
    api.fail('POST', 'markets/wheels/requests', 503);
    await fillInForm({ 'Name of the rule': 'Harbour', Action: 'Flag' });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Submit the rule' }),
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
        provideFraudPaymentsFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(WriteAPaymentRulePage);
    return api;
  }
});
