import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { providePaymentApprovalsFakes } from '@marketplace/treasury/payment-approvals/testing';
import { CreateAPaymentBatchPage } from '../create-a-payment-batch-page/create-a-payment-batch-page';

describe(CreateAPaymentBatchPage, () => {
  it('sends what was filled in', async () => {
    const api = openPage();
    await fillInForm({
      'Batch title': 'Harbour',
      'Pay items due by': '2026-04-02',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Create the batch' }),
    );

    expect(
      await screen.findByText('The batch is waiting for approval.'),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toMatchObject([
      { body: { kind: 'treasury/payment-approvals/create-a-payment-batch' } },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Create the batch' }),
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
      'Batch title': 'Harbour',
      'Pay items due by': '2026-04-02',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Create the batch' }),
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
        providePaymentApprovalsFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(CreateAPaymentBatchPage);
    return api;
  }
});
