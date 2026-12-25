import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { provideWidget } from '@marketplace/core/widgets/util';
import {
  ListingRepositoryFake,
  listingMother,
  provideListingRepositoryFake,
} from '@marketplace/entities/listing/testing';
import { screen } from '@testing-library/dom';
import { RecordSpotlightWidget } from './record-spotlight-widget';

const COMET = listingMother.build({
  id: 'demo:7',
  title: 'Comet',
  description: 'Hardly worn.',
  price: { amount: 80, currency: 'EUR' },
});

describe(RecordSpotlightWidget, () => {
  it('shows the first one that fits, with the fields a market chose', async () => {
    mount({ words: 'description', small: 'price', link: 'listing/details' });

    expect(
      await screen.findByRole('heading', { name: 'Comet' }),
    ).toBeInstanceOf(HTMLElement);
    expect(screen.getByText('Hardly worn.')).toBeInstanceOf(HTMLElement);
    expect(screen.getByText('€80')).toBeInstanceOf(HTMLElement);
    expect(
      screen.getByRole('link', { name: 'Have a look' }).getAttribute('href'),
    ).toMatch(/\/listing\/details\/demo:7$/);
  });

  it('leads to a page of its own when there is one', async () => {
    mount({ page: 'fleet/my-tour', link: 'listing/details' });

    const link = await screen.findByRole('link', { name: 'Have a look' });
    expect(link.getAttribute('href')).toMatch(/\/fleet\/my-tour$/);
  });
});

function mount(options: object): void {
  TestBed.configureTestingModule({
    providers: [
      provideMarket(),
      provideRouter([]),
      provideWidget({ options: { kind: 'listing', ...options } }),
      provideListingRepositoryFake(),
    ],
  });
  TestBed.inject(ListingRepositoryFake).set([COMET]);
  TestBed.createComponent(RecordSpotlightWidget);
}
