import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  ItemRepositoryFake,
  itemMother,
} from '@marketplace/entities/item/testing';
import {
  ItemsSeed,
  provideItemsFakes,
} from '@marketplace/product-data/items/testing';
import { RecentlyChangedItemsWidget } from '../recently-changed-items-widget/recently-changed-items-widget';

describe(RecentlyChangedItemsWidget, () => {
  it('shows no more than the market wants', async () => {
    mountRecentlyChangedItems({ options: { count: 2 } });

    // The list has an order of its own, so any two of them may be the ones shown.
    const names = [...new Set(itemMother.list(4).map((one) => one.name))];
    const shown = () =>
      names.filter((name) => screen.queryAllByText(name).length).length;
    await expect.poll(shown).toBeGreaterThan(0);
    expect(shown()).toBeLessThanOrEqual(2);
  });

  it('leaves the heading to a tab around it', async () => {
    mountRecentlyChangedItems({ label: 'In a tab' });

    await screen.findAllByText(itemMother.list(1)[0].name);
    expect(
      screen.queryByRole('heading', { name: 'Changed recently' }),
    ).toBeNull();
  });

  it('disappears when there is nothing to show', async () => {
    mountRecentlyChangedItems({
      seed: { items: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('Nothing was changed yet');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountRecentlyChangedItems({ seed: { items: [] } });

    const words = await screen.findByText('Nothing was changed yet');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountRecentlyChangedItems({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it.each(['rows', 'cards'])('says what matters as “%s”', async (design) => {
    mountRecentlyChangedItems({ design });

    expect(
      (await screen.findAllByText(itemMother.list(1)[0].name)).length,
    ).toBeGreaterThan(0);
  });

  function mountRecentlyChangedItems({
    seed = { items: itemMother.list(4, { updatedAt: '2026-03-02T10:00:00Z' }) },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: ItemsSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideItemsFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
      ],
    });
    const repository = TestBed.inject(ItemRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(RecentlyChangedItemsWidget);
    return repository;
  }
});
