import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { provideMonthEndFakes } from '@marketplace/finance/month-end/testing';
import { CloseTheMonthPage } from '../close-the-month-page/close-the-month-page';

describe(CloseTheMonthPage, () => {
  it('goes through the steps, looks back and sends it', async () => {
    const api = openPage();
    await screen.findByRole('heading', { name: 'Month' });
    await fillInForm({ 'Which month?': 'January' });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );
    await screen.findByRole('heading', { name: 'Checks' });
    await fillInForm({
      'The bank is matched': true,
      'Drafts are posted': true,
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );
    await userEvent.click(
      await screen.findByRole('button', { name: 'Close the month' }),
    );

    expect(
      await screen.findByText(
        'The month is closed. Nothing can be changed in it now.',
      ),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toMatchObject([
      { body: { kind: 'finance/month-end/close-the-month' } },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );

    expect(
      (await screen.findAllByText('Choose an option')).length,
    ).toBeGreaterThan(0);
    expect(api.writes).toEqual([]);
  });

  it('goes back from the review to a step', async () => {
    openPage();
    await screen.findByRole('heading', { name: 'Month' });
    await fillInForm({ 'Which month?': 'January' });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );
    await screen.findByRole('heading', { name: 'Checks' });
    await fillInForm({
      'The bank is matched': true,
      'Drafts are posted': true,
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );

    await userEvent.click(
      await screen.findByRole('button', { name: 'Change Month' }),
    );

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Change Month' }))
      .toBeNull();
    expect(screen.getByRole('heading', { name: 'Month' })).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('keeps the answers when sending fails', async () => {
    const api = openPage();
    api.fail('POST', 'markets/wheels/requests', 503);
    await screen.findByRole('heading', { name: 'Month' });
    await fillInForm({ 'Which month?': 'January' });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );
    await screen.findByRole('heading', { name: 'Checks' });
    await fillInForm({
      'The bank is matched': true,
      'Drafts are posted': true,
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );
    await userEvent.click(
      await screen.findByRole('button', { name: 'Close the month' }),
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
        provideMonthEndFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(CloseTheMonthPage);
    return api;
  }
});
