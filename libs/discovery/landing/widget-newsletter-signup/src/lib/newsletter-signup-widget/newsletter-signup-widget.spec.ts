import { inputBinding, outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  LandingSeed,
  provideLandingFakes,
} from '@marketplace/discovery/landing/testing';
import { NewsletterSignupOptions } from '../newsletter-signup-options';
import { NewsletterSignupSettings } from '../newsletter-signup-settings/newsletter-signup-settings';
import { NewsletterSignupWidget } from '../newsletter-signup-widget/newsletter-signup-widget';

describe(NewsletterSignupWidget, () => {
  it('sends the answers, and thanks for them', async () => {
    mountNewsletterSignup();
    await screen.findByLabelText(/^Email address/);

    await fillInForm({ 'Email address': 'ada@example.com' });
    await userEvent.click(
      screen.getByRole('button', { name: 'Send it to me' }),
    );

    expect(
      await screen.findByText('Have a look in your inbox to confirm it'),
    ).toBeInstanceOf(HTMLElement);
  });

  it('sends nothing before it has what it needs', async () => {
    mountNewsletterSignup();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Send it to me' }),
    );

    expect(
      await screen.findByLabelText(/^Email address/, {
        selector: '[aria-invalid="true"]',
      }),
    ).toBeInstanceOf(HTMLElement);
    expect(
      screen.queryByText('Have a look in your inbox to confirm it'),
    ).toBeNull();
  });

  it('hands over what was changed in the studio', async () => {
    const optionsChange = mountSettings({});

    await fillInForm({ Heading: 'Something of our own' });
    await userEvent.click(
      screen.getByRole('button', { name: 'Use these settings' }),
    );

    await expect
      .poll(() => optionsChange.mock.lastCall?.[0])
      .toMatchObject({ title: 'Something of our own' });
  });

  function mountNewsletterSignup({
    seed = {},
    ...placed
  }: Partial<PlacedWidget> & { readonly seed?: LandingSeed } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideLandingFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    TestBed.inject(ApiClientFake).onPost('markets/wheels/requests', {
      id: '1',
      status: 'sent',
    });
    TestBed.createComponent(NewsletterSignupWidget);
  }

  function mountSettings(options: Partial<NewsletterSignupOptions>) {
    const optionsChange =
      vi.fn<(options: Partial<NewsletterSignupOptions>) => void>();
    TestBed.createComponent(NewsletterSignupSettings, {
      bindings: [
        inputBinding('options', () => options),
        outputBinding('optionsChange', optionsChange),
      ],
    });
    return optionsChange;
  }
});
