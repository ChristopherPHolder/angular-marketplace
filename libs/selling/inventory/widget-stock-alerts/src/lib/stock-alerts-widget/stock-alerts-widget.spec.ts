import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideWidget } from '@marketplace/core/widgets/util';
import {
  ListingRepositoryFake,
  listingMother,
} from '@marketplace/entities/listing/testing';
import { provideInventoryFakes } from '@marketplace/selling/inventory/testing';
import { StockAlertsOptions } from '../stock-alerts-options';
import { StockAlertsWidget } from './stock-alerts-widget';

const live = (id: string, title: string, quantity: number) =>
  listingMother.build({ id, title, quantity, status: 'live' });

describe(StockAlertsWidget, () => {
  it('names what runs out, the emptiest first', async () => {
    mount([
      live('demo:1', 'Lamp', 2),
      live('demo:2', 'Rug', 0),
      live('demo:3', 'Chair', 30),
    ]);

    await screen.findByRole('link', { name: 'Rug' });

    expect(
      screen.getAllByRole('link').map(({ textContent }) => textContent?.trim()),
    ).toEqual(['Rug', 'Lamp']);
    expect(screen.getByText('None left')).toBeInstanceOf(HTMLElement);
  });

  it('fills it up with a click', async () => {
    const fake = mount([live('demo:2', 'Rug', 1)]);

    await userEvent.click(
      await screen.findByRole('button', { name: '5 more of Rug' }),
    );

    expect(
      await screen.findByText('There is enough of everything'),
    ).toBeInstanceOf(HTMLElement);
    expect(await fake.get('demo:2')).toMatchObject({ quantity: 6 });
  });

  it('warns as early as the market wants', async () => {
    mount([live('demo:3', 'Chair', 30)], { atMost: 50 });

    expect(await screen.findByText('30 left')).toBeInstanceOf(HTMLElement);
  });

  function mount(
    listings: ReturnType<typeof live>[],
    options: Partial<StockAlertsOptions> = {},
  ) {
    TestBed.configureTestingModule({
      providers: [
        provideInventoryFakes({ listings }),
        provideRouter([]),
        provideWidget({ options }),
      ],
    });
    TestBed.createComponent(StockAlertsWidget);
    return TestBed.inject(ListingRepositoryFake);
  }
});
