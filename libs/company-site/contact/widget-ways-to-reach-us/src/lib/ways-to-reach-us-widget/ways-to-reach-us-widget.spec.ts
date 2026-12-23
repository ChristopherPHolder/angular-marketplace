import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { provideWidget } from '@marketplace/core/widgets/util';
import { WaysToReachUsWidget } from './ways-to-reach-us-widget';

describe(WaysToReachUsWidget, () => {
  beforeEach(() => vi.useFakeTimers({ toFake: ['Date'] }));
  afterEach(() => vi.useRealTimers());

  it('shows the ways for what somebody chooses', async () => {
    mountWays();
    expect(
      await screen.findByRole('link', { name: 'My orders' }),
    ).toHaveProperty('pathname', '/orders/purchases');

    await userEvent.click(screen.getByRole('button', { name: 'An interview' }));

    expect(
      await screen.findByRole('link', { name: 'press@mail.invalid' }),
    ).toHaveProperty('href', 'mailto:press@mail.invalid');
    expect(screen.queryByRole('link', { name: 'My orders' })).toBeNull();
  });

  it('says that somebody picks up', async () => {
    // A Monday.
    mountWays('2026-03-02T10:00:00Z');

    expect(await screen.findByText('Somebody picks up now')).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('says when somebody picks up again', async () => {
    mountWays('2026-03-02T19:00:00Z');

    expect(
      await screen.findByText('Somebody picks up again on Friday at 09:00'),
    ).toBeInstanceOf(HTMLElement);
  });

  function mountWays(now = '2026-03-02T10:00:00Z') {
    vi.setSystemTime(now);
    TestBed.configureTestingModule({
      providers: [
        provideMarket(),
        provideRouter([]),
        provideWidget({
          options: {
            topics: [
              {
                name: 'Something I bought',
                path: 'orders/purchases',
                pathLabel: 'My orders',
                phone: '+00 555 0100',
              },
              { name: 'An interview', email: 'press@mail.invalid' },
            ],
            hours: [
              { weekday: 1, opens: '08:00', closes: '18:00' },
              { weekday: 5, opens: '09:00', closes: '12:00' },
            ],
          },
        }),
      ],
    });
    TestBed.createComponent(WaysToReachUsWidget);
  }
});
