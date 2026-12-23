import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { provideWinBackFakes } from '@marketplace/customers/win-back/testing';
import { WinACustomerBackPage } from '../win-a-customer-back-page/win-a-customer-back-page';

describe(WinACustomerBackPage, () => {
  it('goes through the steps, looks back and sends it', async () => {
    const api = openPage();
    await screen.findByRole('heading', { name: 'Who' });
    await fillInForm({ Customer: 'Harbour' });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );
    await screen.findByRole('heading', { name: 'What' });
    await fillInForm({
      'What do you offer?': 'A voucher',
      'Your message': 'Close to the water, if possible',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );
    await userEvent.click(
      await screen.findByRole('button', { name: 'Send it' }),
    );

    expect(
      await screen.findByText('Sent. We tell you if they come back.'),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toMatchObject([
      {
        body: {
          kind: 'customers/win-back/win-a-customer-back',
          about: 'demo:4',
        },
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
    await screen.findByRole('heading', { name: 'Who' });
    await fillInForm({ Customer: 'Harbour' });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );
    await screen.findByRole('heading', { name: 'What' });
    await fillInForm({
      'What do you offer?': 'A voucher',
      'Your message': 'Close to the water, if possible',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );

    await userEvent.click(
      await screen.findByRole('button', { name: 'Change Who' }),
    );

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Change Who' }))
      .toBeNull();
    expect(screen.getByRole('heading', { name: 'Who' })).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('keeps the answers when sending fails', async () => {
    const api = openPage();
    api.fail('POST', 'markets/wheels/requests', 503);
    await screen.findByRole('heading', { name: 'Who' });
    await fillInForm({ Customer: 'Harbour' });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );
    await screen.findByRole('heading', { name: 'What' });
    await fillInForm({
      'What do you offer?': 'A voucher',
      'Your message': 'Close to the water, if possible',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );
    await userEvent.click(
      await screen.findByRole('button', { name: 'Send it' }),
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
        provideWinBackFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(WinACustomerBackPage, {
      bindings: [inputBinding('userId', () => 'demo:4')],
    });
    return api;
  }
});
