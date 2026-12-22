import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { provideWidget } from '@marketplace/core/widgets/util';
import { Quote } from '@marketplace/entities/quote/model';
import { quoteMother } from '@marketplace/entities/quote/testing';
import {
  CUSTOMER,
  provideOverviewFakes,
} from '@marketplace/services/overview/testing';
import { OpenServiceOffersWidget } from './open-service-offers-widget';

describe(OpenServiceOffersWidget, () => {
  it('starts with the offer that runs out first', async () => {
    mountWidget([
      offer('Home and away', '2026-03-20'),
      offer('Door to door', '2026-03-10'),
      offer('A close look', '2026-03-15'),
    ]);

    expect(
      await screen.findByRole('link', { name: 'And 1 more' }),
    ).toBeInstanceOf(HTMLElement);
    expect(
      screen.getAllByRole('listitem').map((item) => item.textContent),
    ).toEqual([
      expect.stringMatching(/Door to door.*Until tomorrow/s),
      expect.stringMatching(/A close look.*Another 6 days/s),
    ]);
  });

  function mountWidget(offers: readonly Quote[]) {
    vi.useFakeTimers({ toFake: ['Date'], now: Date.parse('2026-03-09') });
    onTestFinished(() => void vi.useRealTimers());
    TestBed.configureTestingModule({
      providers: [
        provideWidget({ options: { count: 2 } }),
        provideOverviewFakes({ offers }),
        provideRouter([]),
      ],
    });
    TestBed.createComponent(OpenServiceOffersWidget);
  }

  const offer = (title: string, validUntil: string) =>
    quoteMother.build({
      id: `demo:${title}`,
      title,
      validUntil,
      status: 'offered',
      customerId: CUSTOMER,
    });
});
