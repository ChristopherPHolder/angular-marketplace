import { inputBinding, outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { fillInForm } from '@marketplace/core/forms/testing';
import { provideBrowserStorageFake } from '@marketplace/core/storage/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  RecommendationsSeed,
  provideRecommendationsFakes,
} from '@marketplace/discovery/recommendations/testing';
import {
  ListingRepositoryFake,
  listingMother,
} from '@marketplace/entities/listing/testing';
import { SimilarListingsOptions } from '../similar-listings-options';
import { SimilarListingsSettings } from '../similar-listings-settings/similar-listings-settings';
import { SimilarListingsWidget } from '../similar-listings-widget/similar-listings-widget';

describe(SimilarListingsWidget, () => {
  it('shows no more than the market wants', async () => {
    mountSimilarListings({ options: { count: 2 } });

    await screen.findAllByText(listingMother.list(1)[0].title);
    expect(screen.queryByText(listingMother.list(3)[2].title)).toBeNull();
  });

  it('leaves the heading to a tab around it', async () => {
    mountSimilarListings({ label: 'In a tab' });

    await screen.findAllByText(listingMother.list(1)[0].title);
    expect(
      screen.queryByRole('heading', { name: 'Similar listings' }),
    ).toBeNull();
  });

  it('disappears when there is nothing to show', async () => {
    mountSimilarListings({
      seed: {
        listings: listingMother
          .list(4, { categoryId: 'demo:5', status: 'live' })
          .slice(3),
      },
    });

    const words = await screen.findByText(
      'There is nothing like it at the moment',
    );
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountSimilarListings({
      seed: {
        listings: listingMother
          .list(4, { categoryId: 'demo:5', status: 'live' })
          .slice(3),
      },
      options: { whenEmpty: 'say' },
    });

    const words = await screen.findByText(
      'There is nothing like it at the moment',
    );
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('needs a page that is about one', async () => {
    mountSimilarListings({ context: {} });

    expect(
      await screen.findByText('Open a listing to see others like it'),
    ).toBeInstanceOf(HTMLElement);
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountSimilarListings({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it.each(['carousel', 'grid', 'list', 'comparison'])(
    'says what matters as “%s”',
    async (design) => {
      mountSimilarListings({ design });

      expect(
        (await screen.findAllByText(listingMother.list(1)[0].title)).length,
      ).toBeGreaterThan(0);
    },
  );

  it('hands over what was changed in the studio', async () => {
    const optionsChange = mountSettings({});

    await fillInForm({ Heading: 'Something of our own' });
    await userEvent.click(
      screen.getByRole('button', { name: 'Use these settings' }),
    );

    await expect
      .poll(() => optionsChange.mock.lastCall?.[0])
      .toMatchObject({ title: 'Something of our own' });
  });

  function mountSimilarListings({
    seed = {
      listings: listingMother.list(4, {
        categoryId: 'demo:5',
        status: 'live',
        favorites: 7,
      }),
    },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: RecommendationsSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget({ context: { listingId: 'demo:4' }, ...placed }),
        provideRecommendationsFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideBrowserStorageFake(),
      ],
    });
    const repository = TestBed.inject(ListingRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(SimilarListingsWidget);
    return repository;
  }

  function mountSettings(options: Partial<SimilarListingsOptions>) {
    const optionsChange =
      vi.fn<(options: Partial<SimilarListingsOptions>) => void>();
    TestBed.createComponent(SimilarListingsSettings, {
      bindings: [
        inputBinding('options', () => options),
        outputBinding('optionsChange', optionsChange),
      ],
    });
    return optionsChange;
  }
});
