import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideVerificationFakes } from '@marketplace/account/verification/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { BusinessCheckPage } from '../business-check-page/business-check-page';

describe(BusinessCheckPage, () => {
  it('goes through the steps, looks back and sends it', async () => {
    const api = openPage();
    await screen.findByRole('heading', { name: 'Company' });
    await fillInForm({
      'Company name': 'Harbour',
      'Register number': 'Harbour',
      Country: 'Harbour',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );
    await screen.findByRole('heading', { name: 'Who answers for it' });
    await fillInForm({
      'Full name': 'Harbour',
      'E-mail': 'ada@harbour.example',
      'I may act for this company': true,
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );
    await userEvent.click(
      await screen.findByRole('button', { name: 'Send for checking' }),
    );

    expect(
      await screen.findByText(
        'We have everything. The check takes about two days.',
      ),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toMatchObject([
      {
        body: { kind: 'account/verification/business-check', about: 'demo:4' },
      },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );

    expect((await screen.findAllByText('Fill this in')).length).toBeGreaterThan(
      0,
    );
    expect(api.writes).toEqual([]);
  });

  it('goes back from the review to a step', async () => {
    openPage();
    await screen.findByRole('heading', { name: 'Company' });
    await fillInForm({
      'Company name': 'Harbour',
      'Register number': 'Harbour',
      Country: 'Harbour',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );
    await screen.findByRole('heading', { name: 'Who answers for it' });
    await fillInForm({
      'Full name': 'Harbour',
      'E-mail': 'ada@harbour.example',
      'I may act for this company': true,
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );

    await userEvent.click(
      await screen.findByRole('button', { name: 'Change Company' }),
    );

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Change Company' }))
      .toBeNull();
    expect(screen.getByRole('heading', { name: 'Company' })).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('keeps the answers when sending fails', async () => {
    const api = openPage();
    api.fail('POST', 'markets/wheels/requests', 503);
    await screen.findByRole('heading', { name: 'Company' });
    await fillInForm({
      'Company name': 'Harbour',
      'Register number': 'Harbour',
      Country: 'Harbour',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );
    await screen.findByRole('heading', { name: 'Who answers for it' });
    await fillInForm({
      'Full name': 'Harbour',
      'E-mail': 'ada@harbour.example',
      'I may act for this company': true,
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );
    await userEvent.click(
      await screen.findByRole('button', { name: 'Send for checking' }),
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
        provideVerificationFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(BusinessCheckPage, {
      bindings: [inputBinding('userId', () => 'demo:4')],
    });
    return api;
  }
});
