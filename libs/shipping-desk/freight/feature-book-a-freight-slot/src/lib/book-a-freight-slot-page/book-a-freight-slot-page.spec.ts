import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { provideFreightFakes } from '@marketplace/shipping-desk/freight/testing';
import { BookAFreightSlotPage } from '../book-a-freight-slot-page/book-a-freight-slot-page';

describe(BookAFreightSlotPage, () => {
  it('sends what was filled in', async () => {
    const api = openPage();
    await fillInForm({
      'Booking number': 'Harbour',
      Day: '2026-04-02',
      Window: 'Early morning',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Book it' }),
    );

    expect(
      await screen.findByText('The slot is held for your load.'),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toMatchObject([
      { body: { kind: 'shipping-desk/freight/book-a-freight-slot' } },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Book it' }),
    );

    expect((await screen.findAllByText('Fill this in')).length).toBeGreaterThan(
      0,
    );
    expect(api.writes).toEqual([]);
  });

  it('keeps the answers when sending fails', async () => {
    const api = openPage();
    api.fail('POST', 'markets/wheels/requests', 503);
    await fillInForm({
      'Booking number': 'Harbour',
      Day: '2026-04-02',
      Window: 'Early morning',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Book it' }),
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
        provideFreightFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(BookAFreightSlotPage);
    return api;
  }
});
