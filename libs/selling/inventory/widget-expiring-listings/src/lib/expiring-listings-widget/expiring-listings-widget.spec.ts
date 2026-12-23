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
import { ExpiringListingsWidget } from './expiring-listings-widget';

const DAY = 86_400_000;
const inDays = (days: number) =>
  new Date(Date.now() + days * DAY).toISOString();
const ending = (id: string, title: string, days: number, bids = 0) =>
  listingMother.build({
    id,
    title,
    bids,
    endsAt: inDays(days),
    status: 'live',
  });

describe(ExpiringListingsWidget, () => {
  it('shows what ends first, and leaves out what has time', async () => {
    mount([
      ending('demo:1', 'Lamp', 5),
      ending('demo:2', 'Rug', 1.5),
      ending('demo:3', 'Chair', 40),
    ]);

    await screen.findByRole('link', { name: 'Rug' });

    expect(
      screen.getAllByRole('link').map(({ textContent }) => textContent?.trim()),
    ).toEqual(['Rug', 'Lamp']);
  });

  it('gives one more time', async () => {
    const lamp = ending('demo:1', 'Lamp', 5);
    const fake = mount([lamp]);

    await userEvent.click(
      await screen.findByRole('button', { name: '14 more days for Lamp' }),
    );

    expect(
      await screen.findByText('Nothing ends in the next days'),
    ).toBeInstanceOf(HTMLElement);
    const { endsAt } = await fake.get('demo:1');
    expect(Date.parse(endsAt ?? '') - Date.parse(lamp.endsAt ?? '')).toBe(
      14 * DAY,
    );
  });

  it('keeps the end of an auction somebody has bid in', async () => {
    mount([ending('demo:1', 'Lamp', 5, 3)]);

    expect(await screen.findByText('Bids: 3')).toBeInstanceOf(HTMLElement);
    expect(screen.queryByRole('button')).toBeNull();
  });

  function mount(listings: ReturnType<typeof ending>[]) {
    TestBed.configureTestingModule({
      providers: [
        provideInventoryFakes({ listings }),
        provideRouter([]),
        provideWidget({}),
      ],
    });
    TestBed.createComponent(ExpiringListingsWidget);
    return TestBed.inject(ListingRepositoryFake);
  }
});
