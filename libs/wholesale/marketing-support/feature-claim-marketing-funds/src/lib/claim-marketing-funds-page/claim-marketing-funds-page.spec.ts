import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { provideMarketingSupportFakes } from '@marketplace/wholesale/marketing-support/testing';
import { ClaimMarketingFundsPage } from '../claim-marketing-funds-page/claim-marketing-funds-page';

describe(ClaimMarketingFundsPage, () => {
  it('goes through the steps, looks back and sends it', async () => {
    const api = openPage();
    await screen.findByRole('heading', { name: 'Activity' });
    await fillInForm({
      'What you did': 'Print advert',
      'Date it ran': '2026-04-02',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );
    await screen.findByRole('heading', { name: 'Proof' });
    await fillInForm({
      'Amount spent in euro': 5,
      'Link to receipts and pictures': 'https://harbour.example/file',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );
    await userEvent.click(
      await screen.findByRole('button', { name: 'Claim the money' }),
    );

    expect(
      await screen.findByText(
        'Your claim is in. We pay once we have checked the receipts.',
      ),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toMatchObject([
      { body: { kind: 'wholesale/marketing-support/claim-marketing-funds' } },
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
    await screen.findByRole('heading', { name: 'Activity' });
    await fillInForm({
      'What you did': 'Print advert',
      'Date it ran': '2026-04-02',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );
    await screen.findByRole('heading', { name: 'Proof' });
    await fillInForm({
      'Amount spent in euro': 5,
      'Link to receipts and pictures': 'https://harbour.example/file',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );

    await userEvent.click(
      await screen.findByRole('button', { name: 'Change Activity' }),
    );

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Change Activity' }))
      .toBeNull();
    expect(screen.getByRole('heading', { name: 'Activity' })).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('keeps the answers when sending fails', async () => {
    const api = openPage();
    api.fail('POST', 'markets/wheels/requests', 503);
    await screen.findByRole('heading', { name: 'Activity' });
    await fillInForm({
      'What you did': 'Print advert',
      'Date it ran': '2026-04-02',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );
    await screen.findByRole('heading', { name: 'Proof' });
    await fillInForm({
      'Amount spent in euro': 5,
      'Link to receipts and pictures': 'https://harbour.example/file',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );
    await userEvent.click(
      await screen.findByRole('button', { name: 'Claim the money' }),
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
        provideMarketingSupportFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(ClaimMarketingFundsPage);
    return api;
  }
});
