import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { provideConsentFake } from '@marketplace/core/consent/testing';
import { provideRecommendationsFakes } from '@marketplace/discovery/recommendations/testing';
import { SeenListings } from '@marketplace/discovery/recommendations/data-access';
import { listingMother } from '@marketplace/entities/listing/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { PickedForYouPage } from './picked-for-you-page';

describe(PickedForYouPage, () => {
  it('shows what many people like, as long as nobody looked at anything', async () => {
    openPage();

    expect(
      await screen.findByRole('heading', { name: 'Many people like these' }),
    ).toBeInstanceOf(HTMLElement);
    expect(screen.queryByRole('button', { name: /^Forget/ })).toBeNull();
  });

  it('follows what somebody looked at, until they want it forgotten', async () => {
    openPage({ seen: 'demo:lamp' });
    await screen.findByRole('heading', {
      name: 'Because of what you looked at',
    });

    await userEvent.click(
      screen.getByRole('button', { name: 'Forget what I looked at' }),
    );

    expect(
      await screen.findByRole('heading', { name: 'Many people like these' }),
    ).toBeInstanceOf(HTMLElement);
  });

  function openPage({ seen }: { readonly seen?: string } = {}) {
    const lamp = { type: 'lamp', categoryId: 'lamp', status: 'live' } as const;
    TestBed.configureTestingModule({
      providers: [
        provideRecommendationsFakes({
          listings: ['demo:lamp', 'demo:brass', 'demo:floor'].map((id) =>
            listingMother.build({ ...lamp, id }),
          ),
        }),
        provideConsentFake(['suggestions']),
        provideRouter([]),
      ],
    });
    if (seen) TestBed.inject(SeenListings).remember(seen);
    TestBed.createComponent(PickedForYouPage);
  }
});
