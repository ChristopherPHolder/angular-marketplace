import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { PersonalStore } from '@marketplace/core/configuration/util';
import { provideBrowserStorageFake } from '@marketplace/core/storage/testing';
import { provideWidget } from '@marketplace/core/widgets/util';
import { provideRecommendationsFakes } from '@marketplace/discovery/recommendations/testing';
import { listingMother } from '@marketplace/entities/listing/testing';
import { PickedForYourGroupWidget } from './picked-for-your-group-widget';

describe(PickedForYourGroupWidget, () => {
  it('shows what was picked for the person’s group', async () => {
    const [first] = listingMother.list(2);
    TestBed.configureTestingModule({
      providers: [
        provideWidget({}),
        provideRecommendationsFakes({ listings: listingMother.list(2) }),
        provideRouter([{ path: '**', children: [] }]),
        provideBrowserStorageFake(),
      ],
    });
    TestBed.inject(PersonalStore).use({
      market: {},
      groups: [
        {
          id: 'regulars',
          label: 'Regulars',
          values: {
            'content:picks': { heading: 'For regulars', listings: [first.id] },
          },
        },
      ],
      person: {},
    });
    TestBed.createComponent(PickedForYourGroupWidget);

    expect((await screen.findAllByText(first.title)).length).toBeGreaterThan(0);
    expect(screen.getByRole('heading', { name: 'For regulars' })).toBeTruthy();
  });
});
