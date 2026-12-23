import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { Store } from '@marketplace/entities/store/model';
import { storeMother } from '@marketplace/entities/store/testing';
import { PlacesOpeningHours } from '../places-opening-hours/places-opening-hours';

describe(PlacesOpeningHours, () => {
  it('says days with the same hours only once', async () => {
    mountHours({
      hours: [1, 2, 3, 4, 5].map((weekday) => ({
        weekday,
        opens: '09:00',
        closes: '18:00',
      })),
      closures: [],
    });

    const terms = await screen.findAllByRole('term');
    expect(
      terms.map(({ textContent }) => textContent?.replace(/\s+/g, ' ').trim()),
    ).toEqual(['Mon – Fri', 'Sat – Sun']);
    expect(screen.getByText('Closed')).toBeInstanceOf(HTMLElement);
  });

  it('shows both halves of a day with a break', async () => {
    mountHours({
      hours: [
        { weekday: 1, opens: '15:00', closes: '18:00' },
        { weekday: 1, opens: '09:00', closes: '12:00' },
      ],
      closures: [],
    });

    const [morning, afternoon] = await screen.findAllByText(/ – /, {
      selector: 'dd',
    });
    expect(morning.textContent).toContain('9:00');
    expect(afternoon.textContent).toContain('3:00');
  });

  it('announces closed days, but not the ones that are over', async () => {
    mountHours({
      closures: [
        { from: '2020-01-01', reason: 'New floors' },
        { from: '2099-12-24', until: '2099-12-26', reason: 'Holidays' },
      ],
    });

    expect(await screen.findByText(/Holidays/)).toBeInstanceOf(HTMLElement);
    await expect.poll(() => screen.queryByText(/New floors/)).toBeNull();
  });

  function mountHours(changes: Partial<Store>) {
    TestBed.createComponent(PlacesOpeningHours, {
      bindings: [inputBinding('store', () => storeMother.build(changes))],
    });
  }
});
