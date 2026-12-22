import { inputBinding, outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { fillInForm } from '@marketplace/core/forms/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  CollectionsSeed,
  provideCollectionsFakes,
} from '@marketplace/discovery/collections/testing';
import {
  CollectionRepositoryFake,
  collectionMother,
} from '@marketplace/entities/collection/testing';
import { CollectionCarouselOptions } from '../collection-carousel-options';
import { CollectionCarouselSettings } from '../collection-carousel-settings/collection-carousel-settings';
import { CollectionCarouselWidget } from '../collection-carousel-widget/collection-carousel-widget';

describe(CollectionCarouselWidget, () => {
  it('shows no more than the market wants', async () => {
    mountCollectionCarousel({ options: { count: 2 } });

    await screen.findAllByText(collectionMother.list(1)[0].name);
    expect(screen.queryByText(collectionMother.list(3)[2].name)).toBeNull();
  });

  it('leaves the heading to a tab around it', async () => {
    mountCollectionCarousel({ label: 'In a tab' });

    await screen.findAllByText(collectionMother.list(1)[0].name);
    expect(
      screen.queryByRole('heading', { name: 'Put together with care' }),
    ).toBeNull();
  });

  it('disappears when there is nothing to show', async () => {
    mountCollectionCarousel({ seed: { collections: [] } });

    const words = await screen.findByText(
      'Nobody has put anything together yet',
    );
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountCollectionCarousel({
      seed: { collections: [] },
      options: { whenEmpty: 'say' },
    });

    const words = await screen.findByText(
      'Nobody has put anything together yet',
    );
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountCollectionCarousel({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it.each(['cards', 'covers', 'stacked'])(
    'says what matters as “%s”',
    async (design) => {
      mountCollectionCarousel({ design });

      expect(
        (await screen.findAllByText(collectionMother.list(1)[0].name)).length,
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

  function mountCollectionCarousel({
    seed = {
      collections: collectionMother.list(4, {
        status: 'published',
        updatedAt: '2026-03-02T10:00:00Z',
      }),
    },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: CollectionsSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideCollectionsFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
      ],
    });
    const repository = TestBed.inject(CollectionRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(CollectionCarouselWidget);
    return repository;
  }

  function mountSettings(options: Partial<CollectionCarouselOptions>) {
    const optionsChange =
      vi.fn<(options: Partial<CollectionCarouselOptions>) => void>();
    TestBed.createComponent(CollectionCarouselSettings, {
      bindings: [
        inputBinding('options', () => options),
        outputBinding('optionsChange', optionsChange),
      ],
    });
    return optionsChange;
  }
});
