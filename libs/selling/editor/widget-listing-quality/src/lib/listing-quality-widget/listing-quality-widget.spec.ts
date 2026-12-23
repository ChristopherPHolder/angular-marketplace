import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { provideWidget } from '@marketplace/core/widgets/util';
import { Listing } from '@marketplace/entities/listing/model';
import { listingMother } from '@marketplace/entities/listing/testing';
import { provideEditorFakes } from '@marketplace/selling/editor/testing';
import { ListingQualityWidget } from './listing-quality-widget';

const bike = listingMother.build({
  id: 'demo:1',
  type: 'bike',
  title: 'Bike',
  attributes: {},
});

describe(ListingQualityWidget, () => {
  it('leads to the editor with what is missing', async () => {
    mountQuality(bike);

    const hint = await screen.findByRole('link', {
      name: /Answer 1 more questions/,
    });

    expect(hint.getAttribute('href')).toContain(
      'selling/editor/edit-a-listing/demo:1',
    );
  });

  it('shows no more hints than asked for', async () => {
    mountQuality(bike, { most: 1 });

    await screen.findByRole('progressbar');

    expect(screen.getAllByRole('link')).toHaveLength(1);
  });

  function mountQuality(listing: Listing, options = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideRouter([]),
        provideEditorFakes({ listings: [listing] }),
        provideWidget({ options, context: { listingId: listing.id } }),
      ],
    });
    TestBed.createComponent(ListingQualityWidget);
  }
});
