import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { provideRenewalsFakes } from '@marketplace/quoting/renewals/testing';
import { RecordAChurnReasonPage } from '../record-a-churn-reason-page/record-a-churn-reason-page';

describe(RecordAChurnReasonPage, () => {
  it('sends what was filled in', async () => {
    const api = openPage();
    await fillInForm({ 'Contract number': 'Harbour', 'Main reason': 'Price' });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Save the reason' }),
    );

    expect(
      await screen.findByText('Saved. It shows up in the renewal figures.'),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toMatchObject([
      { body: { kind: 'quoting/renewals/record-a-churn-reason' } },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Save the reason' }),
    );

    expect((await screen.findAllByText('Fill this in')).length).toBeGreaterThan(
      0,
    );
    expect(api.writes).toEqual([]);
  });

  it('keeps the answers when sending fails', async () => {
    const api = openPage();
    api.fail('POST', 'markets/wheels/requests', 503);
    await fillInForm({ 'Contract number': 'Harbour', 'Main reason': 'Price' });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Save the reason' }),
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
        provideRenewalsFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(RecordAChurnReasonPage);
    return api;
  }
});
