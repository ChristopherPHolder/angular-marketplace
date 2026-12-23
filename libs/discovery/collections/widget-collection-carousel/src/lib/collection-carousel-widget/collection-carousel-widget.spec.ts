import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  CollectionsSeed,
  provideCollectionsFakes,
} from '@marketplace/discovery/collections/testing';
import {
  CollectionRepositoryFake,
  collectionMother,
} from '@marketplace/entities/collection/testing';
import { CollectionCarouselWidget } from '../collection-carousel-widget/collection-carousel-widget';

describe(CollectionCarouselWidget, () => {
  it('shows no more than the market wants', async () => {
    mountCollectionCarousel({ options: { count: 2 } });

    // The list has an order of its own, so any two of them may be the ones shown.
    const names = [...new Set(collectionMother.list(4).map((one) => one.name))];
    const shown = () =>
      names.filter((name) => screen.queryAllByText(name).length).length;
    await expect.poll(shown).toBeGreaterThan(0);
    expect(shown()).toBeLessThanOrEqual(2);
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

  it.each(['cards', 'covers'])('says what matters as “%s”', async (design) => {
    mountCollectionCarousel({ design });

    expect(
      (await screen.findAllByText(collectionMother.list(1)[0].name)).length,
    ).toBeGreaterThan(0);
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
});
