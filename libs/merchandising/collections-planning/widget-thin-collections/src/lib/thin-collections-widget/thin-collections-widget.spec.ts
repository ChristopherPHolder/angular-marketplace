import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  CollectionRepositoryFake,
  collectionMother,
} from '@marketplace/entities/collection/testing';
import {
  CollectionsPlanningSeed,
  provideCollectionsPlanningFakes,
} from '@marketplace/merchandising/collections-planning/testing';
import { ThinCollectionsWidget } from '../thin-collections-widget/thin-collections-widget';

describe(ThinCollectionsWidget, () => {
  it('shows no more than the market wants', async () => {
    mountThinCollections({ options: { count: 2 } });

    // The list has an order of its own, so any two of them may be the ones shown.
    const names = [...new Set(collectionMother.list(4).map((one) => one.name))];
    const shown = () =>
      names.filter((name) => screen.queryAllByText(name).length).length;
    await expect.poll(shown).toBeGreaterThan(0);
    expect(shown()).toBeLessThanOrEqual(2);
  });

  it('leaves the heading to a tab around it', async () => {
    mountThinCollections({ label: 'In a tab' });

    await screen.findAllByText(collectionMother.list(1)[0].name);
    expect(
      screen.queryByRole('heading', { name: 'Thin collections' }),
    ).toBeNull();
  });

  it('disappears when there is nothing to show', async () => {
    mountThinCollections({
      seed: { collections: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('Every collection is full enough');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountThinCollections({ seed: { collections: [] } });

    const words = await screen.findByText('Every collection is full enough');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountThinCollections({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountThinCollections();

    expect(
      (await screen.findAllByText(collectionMother.list(1)[0].name)).length,
    ).toBeGreaterThan(0);
  });

  function mountThinCollections({
    seed = {
      collections: collectionMother.list(4, { status: 'draft', followers: 7 }),
    },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: CollectionsPlanningSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideCollectionsPlanningFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(CollectionRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(ThinCollectionsWidget);
    return repository;
  }
});
