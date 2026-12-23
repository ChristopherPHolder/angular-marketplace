import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { provideWidget } from '@marketplace/core/widgets/util';
import { listingMother } from '@marketplace/entities/listing/testing';
import { sellerMother } from '@marketplace/entities/seller/testing';
import {
  OnboardingSeed,
  provideOnboardingFakes,
} from '@marketplace/selling/onboarding/testing';
import { SetupChecklistOptions } from '../setup-checklist-options';
import { SetupChecklistWidget } from './setup-checklist-widget';

const shop = sellerMother.build({
  id: 'demo:7',
  userId: 'demo:1',
  kind: 'private',
  about: 'Small and careful',
});
const bike = listingMother.build({ sellerId: shop.id });

describe(SetupChecklistWidget, () => {
  it('counts what is done', async () => {
    mount({ sellers: [shop] });

    const meter = await screen.findByRole('meter');

    expect(meter.getAttribute('aria-valuetext')).toBe('1 of 2');
  });

  it('takes no room once everything is done, unless the market wants a word', async () => {
    mount({ sellers: [shop], listings: [bike] }, { whenComplete: 'say' });

    expect(await screen.findByText(/Your shop is ready/)).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('asks whoever has no shop yet', async () => {
    mount({});

    expect(
      await screen.findByRole('link', { name: 'Start selling' }),
    ).toBeInstanceOf(HTMLElement);
  });

  function mount(
    seed: OnboardingSeed,
    options: Partial<SetupChecklistOptions> = {},
  ) {
    TestBed.configureTestingModule({
      providers: [
        provideOnboardingFakes(seed),
        provideRouter([]),
        provideWidget({ options }),
      ],
    });
    TestBed.createComponent(SetupChecklistWidget);
  }
});
