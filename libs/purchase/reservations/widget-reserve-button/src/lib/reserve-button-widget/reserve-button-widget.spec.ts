import { inputBinding, outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { fillInForm } from '@marketplace/core/forms/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  ReservationsSeed,
  provideReservationsFakes,
} from '@marketplace/purchase/reservations/testing';
import { ReserveButtonOptions } from '../reserve-button-options';
import { ReserveButtonSettings } from '../reserve-button-settings/reserve-button-settings';
import { ReserveButtonWidget } from '../reserve-button-widget/reserve-button-widget';

describe(ReserveButtonWidget, () => {
  it('leads to the page where it happens', async () => {
    mountReserveButton();

    const link = await screen.findByRole('link', { name: 'Reserve it' });
    await expect
      .poll(() => link.getAttribute('href'))
      .toBe('/wheels/purchase/reservations/reserve?listingId=demo:1');
  });

  it('needs a page that is about one', async () => {
    mountReserveButton({ context: {} });

    expect(
      await screen.findByText('Open a listing to see this'),
    ).toBeInstanceOf(HTMLElement);
  });

  it('says what matters', async () => {
    mountReserveButton();

    expect(
      (await screen.findAllByRole('link', { name: 'Reserve it' })).length,
    ).toBeGreaterThan(0);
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

  function mountReserveButton({
    seed = {},
    ...placed
  }: Partial<PlacedWidget> & { readonly seed?: ReservationsSeed } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget({ context: { listingId: 'demo:1' }, ...placed }),
        provideReservationsFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
      ],
    });
    TestBed.createComponent(ReserveButtonWidget);
  }

  function mountSettings(options: Partial<ReserveButtonOptions>) {
    const optionsChange =
      vi.fn<(options: Partial<ReserveButtonOptions>) => void>();
    TestBed.createComponent(ReserveButtonSettings, {
      bindings: [
        inputBinding('options', () => options),
        outputBinding('optionsChange', optionsChange),
      ],
    });
    return optionsChange;
  }
});
