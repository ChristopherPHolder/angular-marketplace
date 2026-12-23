import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { providePrivacyFakes } from '@marketplace/account/privacy/testing';
import { ConsentFake } from '@marketplace/core/consent/testing';
import { provideWidget } from '@marketplace/core/widgets/util';
import { ConsentBannerOptions } from '../consent-banner-options';
import { ConsentBannerWidget } from './consent-banner-widget';

describe(ConsentBannerWidget, () => {
  it.each([
    ['Only what is needed', []],
    ['Allow all of it', ['measuring', 'suggestions']],
  ])('takes “%s” for an answer, and goes', async (name, allowed) => {
    const consent = mountBanner();

    await userEvent.click(await screen.findByRole('button', { name }));

    expect(consent.answer()?.allowed).toEqual(allowed);
    await expect.poll(() => screen.queryByRole('region')).toBeNull();
  });

  it('allows a part of it', async () => {
    const consent = mountBanner();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Let me choose' }),
    );
    await userEvent.click(
      await screen.findByRole('switch', { name: 'Suggest what fits you' }),
    );
    await userEvent.click(
      screen.getByRole('button', { name: 'Save my choice' }),
    );

    expect(consent.answer()?.allowed).toEqual(['suggestions']);
  });

  it('asks in the market’s own words', async () => {
    mountBanner({ title: 'A question before you look around' });

    expect(
      await screen.findByRole('region', {
        name: 'A question before you look around',
      }),
    ).toBeInstanceOf(HTMLElement);
  });

  function mountBanner(options: Partial<ConsentBannerOptions> = {}) {
    TestBed.configureTestingModule({
      providers: [providePrivacyFakes(), provideWidget({ options })],
    });
    TestBed.createComponent(ConsentBannerWidget);
    return TestBed.inject(ConsentFake);
  }
});
