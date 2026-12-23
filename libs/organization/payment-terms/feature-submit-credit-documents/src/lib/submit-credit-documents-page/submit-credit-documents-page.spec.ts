import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { providePaymentTermsFakes } from '@marketplace/organization/payment-terms/testing';
import { SubmitCreditDocumentsPage } from '../submit-credit-documents-page/submit-credit-documents-page';

describe(SubmitCreditDocumentsPage, () => {
  it('sends what was filled in', async () => {
    const api = openPage();
    await fillInForm({
      'Annual accounts link': 'https://harbour.example/file',
      'Contact for questions': 'ada@harbour.example',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Submit them' }),
    );

    expect(
      await screen.findByText('Received. The review takes a few days.'),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toMatchObject([
      { body: { kind: 'organization/payment-terms/submit-credit-documents' } },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Submit them' }),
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
      'Annual accounts link': 'https://harbour.example/file',
      'Contact for questions': 'ada@harbour.example',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Submit them' }),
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
        providePaymentTermsFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(SubmitCreditDocumentsPage);
    return api;
  }
});
