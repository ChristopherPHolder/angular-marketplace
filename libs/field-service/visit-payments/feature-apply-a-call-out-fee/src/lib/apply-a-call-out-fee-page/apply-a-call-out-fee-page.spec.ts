import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { provideVisitPaymentsFakes } from '@marketplace/field-service/visit-payments/testing';
import { ApplyACallOutFeePage } from '../apply-a-call-out-fee-page/apply-a-call-out-fee-page';

describe(ApplyACallOutFeePage, () => {
  it('sends what was filled in', async () => {
    const api = openPage();
    await fillInForm({
      'Visit number': 'Harbour',
      'Fee amount': 5,
      'Why it applies': 'Nobody home',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Apply it' }),
    );

    expect(await screen.findByText('The fee is added.')).toBeInstanceOf(
      HTMLElement,
    );
    expect(api.writes).toMatchObject([
      { body: { kind: 'field-service/visit-payments/apply-a-call-out-fee' } },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Apply it' }),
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
      'Visit number': 'Harbour',
      'Fee amount': 5,
      'Why it applies': 'Nobody home',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Apply it' }),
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
        provideVisitPaymentsFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(ApplyACallOutFeePage);
    return api;
  }
});
