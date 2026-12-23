import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { provideFieldRegistryFake } from '@marketplace/core/catalog/testing';
import {
  ListingRepositoryFake,
  listingMother,
  provideListingRepositoryFake,
} from '@marketplace/entities/listing/testing';
import { ThingsStore } from '@marketplace/studio/catalog/data-access';
import { provideMarketsFakes } from '@marketplace/studio/markets/testing';
import { ThingPreviewWidget } from './thing-preview-widget';

const size = { name: 'size', label: 'Size', type: 'text' };

describe(ThingPreviewWidget, () => {
  it('holds what somebody says against a real listing', async () => {
    openWidget('43');
    expect(await screen.findByText('It fits')).toBeTruthy();

    TestBed.inject(ThingsStore).open('other');

    expect(await screen.findByText('It doesn’t fit')).toBeTruthy();
  });

  it('says when nobody can tell', async () => {
    openWidget('43');
    await screen.findByText('It fits');

    TestBed.inject(ThingsStore).change('foot', { attributes: [] });

    expect(await screen.findByText(/no question in common/)).toBeTruthy();
  });

  it('waits for the first listing', async () => {
    openWidget();

    expect(await screen.findByText(/no listing of this kind/)).toBeTruthy();
  });

  function openWidget(listed?: string) {
    TestBed.configureTestingModule({
      providers: [
        provideMarketsFakes({
          configuration: {
            things: {
              foot: {
                label: 'My foot',
                attributes: [{ ...size, options: ['43'] }],
              },
              other: {
                label: 'Other',
                attributes: [{ ...size, options: ['39'] }],
              },
            },
          },
        }),
        provideListingRepositoryFake(),
        provideFieldRegistryFake(),
      ],
    });
    TestBed.inject(ListingRepositoryFake).setListings(
      listed
        ? [
            listingMother.build({
              type: 'sneaker',
              attributes: { size: listed },
            }),
          ]
        : [],
    );
    TestBed.createComponent(ThingPreviewWidget);
  }
});
