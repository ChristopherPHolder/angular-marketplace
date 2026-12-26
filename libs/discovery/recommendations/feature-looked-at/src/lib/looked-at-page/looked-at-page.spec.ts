import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { SeenListings } from '@marketplace/discovery/recommendations/data-access';
import { provideRecommendationsFakes } from '@marketplace/discovery/recommendations/testing';
import { listingMother } from '@marketplace/entities/listing/testing';
import { LookedAtPage } from './looked-at-page';

describe(LookedAtPage, () => {
  it('forgets one, and keeps the others', async () => {
    const seen = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Forget Lamp' }),
    );

    expect(seen.ids()).toEqual(['demo:chair']);
    expect(
      await screen.findByRole('button', { name: 'Forget Chair' }),
    ).toBeInstanceOf(HTMLElement);
  });

  it('forgets all of it', async () => {
    const seen = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Forget all of it' }),
    );

    expect(seen.ids()).toEqual([]);
    expect(
      await screen.findByText('What you open shows up here'),
    ).toBeInstanceOf(HTMLElement);
  });

  function openPage(): SeenListings {
    TestBed.configureTestingModule({
      providers: [
        provideRecommendationsFakes({
          listings: [
            listingMother.build({ id: 'demo:lamp', title: 'Lamp' }),
            listingMother.build({ id: 'demo:chair', title: 'Chair' }),
          ],
        }),
        provideRouter([{ path: '**', children: [] }]),
      ],
    });
    const seen = TestBed.inject(SeenListings);
    ['demo:chair', 'demo:lamp'].forEach((id) => seen.remember(id));
    TestBed.createComponent(LookedAtPage);
    return seen;
  }
});
