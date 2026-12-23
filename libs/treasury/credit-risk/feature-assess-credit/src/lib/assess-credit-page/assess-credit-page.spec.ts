import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { provideCreditRiskFakes } from '@marketplace/treasury/credit-risk/testing';
import { AssessCreditPage } from '../assess-credit-page/assess-credit-page';

describe(AssessCreditPage, () => {
  it('sends what was filled in', async () => {
    const api = openPage();
    await fillInForm({
      'Customer company': 'Harbour',
      'Requested limit': 5,
      Rating: 'Strong',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Save the assessment' }),
    );

    expect(await screen.findByText('The assessment is filed.')).toBeInstanceOf(
      HTMLElement,
    );
    expect(api.writes).toMatchObject([
      { body: { kind: 'treasury/credit-risk/assess-credit' } },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Save the assessment' }),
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
      'Customer company': 'Harbour',
      'Requested limit': 5,
      Rating: 'Strong',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Save the assessment' }),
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
        provideCreditRiskFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(AssessCreditPage);
    return api;
  }
});
