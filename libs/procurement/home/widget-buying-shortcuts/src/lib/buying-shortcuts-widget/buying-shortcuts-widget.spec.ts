import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { BuyingShortcutsWidget } from '../buying-shortcuts-widget/buying-shortcuts-widget';

describe(BuyingShortcutsWidget, () => {
  it('counts what somebody ticks off', async () => {
    mountBuyingShortcuts();
    await screen.findByText('0 of 3');

    await userEvent.click(
      screen.getByRole('checkbox', { name: 'Order from a purchase list' }),
    );

    expect(await screen.findByText('1 of 3')).toBeInstanceOf(HTMLElement);
  });

  it('says what matters', async () => {
    mountBuyingShortcuts();

    expect(
      (await screen.findAllByText('Order from a purchase list')).length,
    ).toBeGreaterThan(0);
  });

  function mountBuyingShortcuts(placed: Partial<PlacedWidget> = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    TestBed.createComponent(BuyingShortcutsWidget);
  }
});
