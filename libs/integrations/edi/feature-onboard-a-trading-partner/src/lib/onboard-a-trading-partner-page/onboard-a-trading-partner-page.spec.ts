import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { provideEdiFakes } from '@marketplace/integrations/edi/testing';
import { OnboardATradingPartnerPage } from '../onboard-a-trading-partner-page/onboard-a-trading-partner-page';

describe(OnboardATradingPartnerPage, () => {
  it('goes through the steps, looks back and sends it', async () => {
    const api = openPage();
    await screen.findByRole('heading', { name: 'Partner' });
    await fillInForm({
      'Company name': 'Harbour',
      'Partner identifier': 'Harbour',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );
    await screen.findByRole('heading', { name: 'Format' });
    await fillInForm({
      Standard: 'EDIFACT',
      Documents: ['Orders'],
      'Test contact e-mail': 'ada@harbour.example',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );
    await userEvent.click(
      await screen.findByRole('button', { name: 'Start onboarding' }),
    );

    expect(
      await screen.findByText('The partner is set up for testing.'),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toMatchObject([
      { body: { kind: 'integrations/edi/onboard-a-trading-partner' } },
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
    await screen.findByRole('heading', { name: 'Partner' });
    await fillInForm({
      'Company name': 'Harbour',
      'Partner identifier': 'Harbour',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );
    await screen.findByRole('heading', { name: 'Format' });
    await fillInForm({
      Standard: 'EDIFACT',
      Documents: ['Orders'],
      'Test contact e-mail': 'ada@harbour.example',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );

    await userEvent.click(
      await screen.findByRole('button', { name: 'Change Partner' }),
    );

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Change Partner' }))
      .toBeNull();
    expect(screen.getByRole('heading', { name: 'Partner' })).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('keeps the answers when sending fails', async () => {
    const api = openPage();
    api.fail('POST', 'markets/wheels/requests', 503);
    await screen.findByRole('heading', { name: 'Partner' });
    await fillInForm({
      'Company name': 'Harbour',
      'Partner identifier': 'Harbour',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );
    await screen.findByRole('heading', { name: 'Format' });
    await fillInForm({
      Standard: 'EDIFACT',
      Documents: ['Orders'],
      'Test contact e-mail': 'ada@harbour.example',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );
    await userEvent.click(
      await screen.findByRole('button', { name: 'Start onboarding' }),
    );

    expect(
      await screen.findByText(
        'That didn’t work. Your answers are still here, so try it again.',
      ),
    ).toBeInstanceOf(HTMLElement);
  });

  function openPage() {
    TestBed.configureTestingModule({
      providers: [provideEdiFakes(), provideApiClientFake(), provideRouter([])],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(OnboardATradingPartnerPage);
    return api;
  }
});
