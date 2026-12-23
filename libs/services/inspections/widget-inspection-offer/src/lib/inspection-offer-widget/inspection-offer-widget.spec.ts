import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { provideWidget } from '@marketplace/core/widgets/util';
import { provideInspectionFakes } from '@marketplace/services/inspections/testing';
import { InspectionOfferWidget } from './inspection-offer-widget';

describe(InspectionOfferWidget, () => {
  it('says how soon somebody could come, and books that plan', async () => {
    mountWidget({
      context: { listingId: 'demo:7' },
      options: { plan: 'look' },
    });

    const link = await screen.findByRole('link', {
      name: 'Book a visit for €79',
    });

    expect(link.getAttribute('href')).toBe(
      '/wheels/services/inspections?listing=demo:7&plan=look',
    );
    expect(await screen.findByText(/Mar 10, 2026, 8:00 AM/)).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('is not there on a page about nothing', async () => {
    const element = mountWidget({});

    await expect.poll(() => element.hidden).toBe(true);
  });

  function mountWidget(use: Parameters<typeof provideWidget>[0]): HTMLElement {
    vi.useFakeTimers({ toFake: ['Date'], now: Date.parse('2026-03-09') });
    onTestFinished(() => void vi.useRealTimers());
    TestBed.configureTestingModule({
      providers: [
        provideWidget(use),
        provideInspectionFakes(),
        provideRouter([]),
      ],
    });
    return TestBed.createComponent(InspectionOfferWidget).nativeElement;
  }
});
