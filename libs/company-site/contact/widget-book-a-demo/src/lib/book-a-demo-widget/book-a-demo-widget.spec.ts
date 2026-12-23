import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { provideWidget } from '@marketplace/core/widgets/util';
import { BookADemoWidget } from './book-a-demo-widget';

describe(BookADemoWidget, () => {
  beforeEach(() => {
    vi.useFakeTimers({ toFake: ['Date'] });
    // A Friday afternoon.
    vi.setSystemTime('2026-03-06T15:00:00Z');
  });
  afterEach(() => vi.useRealTimers());

  it('asks for the time somebody chose', async () => {
    const received = mountDemo();

    await press('Mar 10, 2026');
    await press('9:30 AM');
    await fillInForm({
      'Your name': 'Juno Hale',
      'Your email address': 'juno@mail.invalid',
    });
    await press('Ask for this time');

    expect(
      await screen.findByRole('heading', { name: /You get an email/ }),
    ).toBeInstanceOf(HTMLElement);
    expect(received).toMatchObject([
      {
        kind: 'company-site/contact/book-a-demo',
        answers: { name: 'Juno Hale', at: '2026-03-10T09:30:00.000Z' },
      },
    ]);
  });

  it('forgets the time when somebody chooses another day', async () => {
    mountDemo();
    await press('9:30 AM');
    await screen.findByText(/once we confirm it/);

    await press('Mar 10, 2026');

    await expect
      .poll(() => screen.queryByText(/once we confirm it/))
      .toBeNull();
  });

  const press = async (name: string) =>
    userEvent.click(await screen.findByRole('button', { name }));

  function mountDemo() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'orbit', language: 'en' }),
        provideApiClientFake(),
        provideWidget({
          options: { opens: '09:00', closes: '10:00', minutes: 30, days: 2 },
        }),
      ],
    });
    const received: unknown[] = [];
    TestBed.inject(ApiClientFake).onPost(
      'markets/orbit/requests',
      ({ body }) => {
        received.push(body);
        return { id: 'demo:1' };
      },
    );
    TestBed.createComponent(BookADemoWidget);
    return received;
  }
});
