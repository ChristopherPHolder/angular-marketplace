import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import {
  SocialProofSeed,
  provideSocialProofFakes,
} from '@marketplace/blocks/social-proof/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { listingMother } from '@marketplace/entities/listing/testing';
import { reviewMother } from '@marketplace/entities/review/testing';
import { ActivityTickerWidget } from '../activity-ticker-widget/activity-ticker-widget';

describe(ActivityTickerWidget, () => {
  it('leads to what it talks about', async () => {
    mountActivityTicker();

    const [listing] = listingMother.list(1);
    const [link] = await screen.findAllByRole('link', {
      name: new RegExp(listing.title),
    });
    expect(link).toHaveProperty('pathname', '/wheels/listing/details/demo:1');
  });

  it('is not there while nothing happened', async () => {
    mountActivityTicker({ seed: { listings: [], reviews: [] } });

    await expect.poll(() => screen.queryByText('Just now')).toBeNull();
  });

  it('says what matters', async () => {
    mountActivityTicker();

    expect(
      (
        await screen.findAllByText(
          new RegExp(reviewMother.list(1)[0].authorName),
        )
      ).length,
    ).toBeGreaterThan(0);
  });

  function mountActivityTicker({
    seed = {
      listings: listingMother.list(4, { status: 'live' }),
      reviews: reviewMother.list(4, { status: 'published' }),
    },
    ...placed
  }: Partial<PlacedWidget> & { readonly seed?: SocialProofSeed } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideSocialProofFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
      ],
    });
    TestBed.createComponent(ActivityTickerWidget);
  }
});
