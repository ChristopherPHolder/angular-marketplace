import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { PageState } from '@marketplace/core/page-state/util';
import { provideWidget } from '@marketplace/core/widgets/util';
import {
  LISTING_DRAFT,
  ListingDraft,
} from '@marketplace/entities/listing/model';
import { listingMother } from '@marketplace/entities/listing/testing';
import { PhotoTipsWidget } from './photo-tips-widget';

const picture = { src: '/a.jpg', alt: '', width: 800, height: 600 };

describe(PhotoTipsWidget, () => {
  it('starts with the front', async () => {
    mountTips();

    expect(await screen.findByText('All of it, from the front')).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('goes on with the next one once there is a photo', async () => {
    const { draft } = mountTips();

    draft.set({ ...listingMother.build(), pictures: [picture, picture] });

    expect(await screen.findByText('The label or the number')).toBeInstanceOf(
      HTMLElement,
    );
    expect(screen.queryByText('All of it, from the front')).toBeNull();
  });

  it('is content once everything is there', async () => {
    const { draft } = mountTips();

    draft.set({
      ...listingMother.build(),
      pictures: Array.from({ length: 8 }, () => picture),
    });

    expect(
      await screen.findByText('You have all the photos people look for.'),
    ).toBeInstanceOf(HTMLElement);
  });

  function mountTips() {
    TestBed.configureTestingModule({
      providers: [PageState, provideWidget({ options: {}, context: {} })],
    });
    TestBed.createComponent(PhotoTipsWidget);
    const draft = TestBed.inject(PageState).value<ListingDraft>(LISTING_DRAFT);
    return { draft };
  }
});
