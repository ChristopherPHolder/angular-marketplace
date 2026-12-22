import { inputBinding, outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { fillInForm } from '@marketplace/core/forms/testing';
import { provideBrowserStorageFake } from '@marketplace/core/storage/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { SavedStore } from '@marketplace/discovery/saved/data-access';
import {
  SavedSeed,
  provideSavedFakes,
} from '@marketplace/discovery/saved/testing';
import {
  ListingRepositoryFake,
  listingMother,
} from '@marketplace/entities/listing/testing';
import { FavouritesStripOptions } from '../favourites-strip-options';
import { FavouritesStripSettings } from '../favourites-strip-settings/favourites-strip-settings';
import { FavouritesStripWidget } from '../favourites-strip-widget/favourites-strip-widget';

describe(FavouritesStripWidget, () => {
  it('shows no more than the market wants', async () => {
    mountFavouritesStrip({ options: { count: 2 } });

    await screen.findAllByText(listingMother.list(1)[0].title);
    expect(screen.queryByText(listingMother.list(3)[2].title)).toBeNull();
  });

  it('leaves the heading to a tab around it', async () => {
    mountFavouritesStrip({ label: 'In a tab' });

    await screen.findAllByText(listingMother.list(1)[0].title);
    expect(
      screen.queryByRole('heading', { name: 'Your favourites' }),
    ).toBeNull();
  });

  it('disappears when there is nothing to show', async () => {
    mountFavouritesStrip({ seed: { listings: [] } });

    const words = await screen.findByText(
      'Press the heart on a listing, and it waits for you here',
    );
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountFavouritesStrip({
      seed: { listings: [] },
      options: { whenEmpty: 'say' },
    });

    const words = await screen.findByText(
      'Press the heart on a listing, and it waits for you here',
    );
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountFavouritesStrip({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it.each(['full', 'compact', 'rows', 'carousel', 'table'])(
    'says what matters as “%s”',
    async (design) => {
      mountFavouritesStrip({ design });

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

  function mountFavouritesStrip({
    seed = { listings: listingMother.list(4) },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: SavedSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideSavedFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideBrowserStorageFake(),
      ],
    });
    const repository = TestBed.inject(ListingRepositoryFake);
    repository.refuse(refusal);
    const kept = TestBed.inject(SavedStore);
    ['demo:4', 'demo:3', 'demo:2', 'demo:1'].forEach((id) => kept.toggle(id));
    TestBed.createComponent(FavouritesStripWidget);
    return repository;
  }

  function mountSettings(options: Partial<FavouritesStripOptions>) {
    const optionsChange =
      vi.fn<(options: Partial<FavouritesStripOptions>) => void>();
    TestBed.createComponent(FavouritesStripSettings, {
      bindings: [
        inputBinding('options', () => options),
        outputBinding('optionsChange', optionsChange),
      ],
    });
    return optionsChange;
  }
});
