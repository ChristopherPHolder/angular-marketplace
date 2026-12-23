import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { providePoliciesFakes } from '@marketplace/compliance/policies/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { ConfirmAPolicyPage } from '../confirm-a-policy-page/confirm-a-policy-page';

describe(ConfirmAPolicyPage, () => {
  it('sends what was filled in', async () => {
    const api = openPage();
    await fillInForm({
      'Which policy?': 'Harbour',
      'I have read and understood it': true,
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'I have read it' }),
    );

    expect(
      await screen.findByText('Thank you. Your name is on it.'),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toMatchObject([
      { body: { kind: 'compliance/policies/confirm-a-policy' } },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'I have read it' }),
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
      'Which policy?': 'Harbour',
      'I have read and understood it': true,
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'I have read it' }),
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
        providePoliciesFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(ConfirmAPolicyPage);
    return api;
  }
});
