import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  ListingRepositoryFake,
  listingMother,
} from '@marketplace/entities/listing/testing';
import {
  HomeSeed,
  provideHomeFakes,
} from '@marketplace/merchandising/home/testing';
import { UnderperformersWidget } from '../underperformers-widget/underperformers-widget';

const listingsInTest = [
  listingMother.build({ id: 'demo:1', title: 'Oak side table', views: 41 }),
  listingMother.build({ id: 'demo:2', title: 'Wool blanket', views: 27 }),
  listingMother.build({ id: 'demo:3', title: 'Desk lamp', views: 13 }),
];

describe(UnderperformersWidget, () => {
  it('starts with the largest', async () => {
    mountUnderperformers();

    const rows = await screen.findAllByRole('rowheader');
    expect(rows).toHaveLength(3);
    expect(rows[0].textContent).toContain('Oak side table');
  });

  it('disappears when there is nothing to show', async () => {
    mountUnderperformers({
      seed: { listings: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('Every listing gets looked at');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountUnderperformers({ seed: { listings: [] } });

    const words = await screen.findByText('Every listing gets looked at');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountUnderperformers({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  function mountUnderperformers({
    seed = { listings: listingsInTest },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: HomeSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideHomeFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(ListingRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(UnderperformersWidget);
    return repository;
  }
});
