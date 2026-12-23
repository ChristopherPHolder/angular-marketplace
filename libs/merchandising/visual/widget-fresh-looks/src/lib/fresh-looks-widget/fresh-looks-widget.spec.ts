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
  VisualSeed,
  provideVisualFakes,
} from '@marketplace/merchandising/visual/testing';
import { FreshLooksWidget } from '../fresh-looks-widget/fresh-looks-widget';

describe(FreshLooksWidget, () => {
  it('shows no more than the market wants', async () => {
    mountFreshLooks({ options: { count: 2 } });

    // The list has an order of its own, so any two of them may be the ones shown.
    const names = [...new Set(collectionMother.list(4).map((one) => one.name))];
    const shown = () =>
      names.filter((name) => screen.queryAllByText(name).length).length;
    await expect.poll(shown).toBeGreaterThan(0);
    expect(shown()).toBeLessThanOrEqual(2);
  });

  it('leaves the heading to a tab around it', async () => {
    mountFreshLooks({ label: 'In a tab' });

    await screen.findAllByText(collectionMother.list(1)[0].name);
    expect(screen.queryByRole('heading', { name: 'Fresh looks' })).toBeNull();
  });

  it('disappears when there is nothing to show', async () => {
    mountFreshLooks({
      seed: { collections: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('No lookbooks yet');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountFreshLooks({ seed: { collections: [] } });

    const words = await screen.findByText('No lookbooks yet');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountFreshLooks({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountFreshLooks();

    expect(
      (await screen.findAllByText(collectionMother.list(1)[0].name)).length,
    ).toBeGreaterThan(0);
  });

  function mountFreshLooks({
    seed = {
      collections: collectionMother.list(4, {
        status: 'published',
        updatedAt: '2026-03-02T10:00:00Z',
      }),
    },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: VisualSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideVisualFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(CollectionRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(FreshLooksWidget);
    return repository;
  }
});
