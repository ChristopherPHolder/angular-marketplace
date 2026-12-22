import { TestBed } from '@angular/core/testing';
import { Category } from '@marketplace/entities/category/model';
import {
  CategoryRepositoryFake,
  categoryMother,
  provideCategoryRepositoryFake,
} from '@marketplace/entities/category/testing';
import { provideMarketsFakes } from '@marketplace/studio/markets/testing';
import { CategoriesStore } from './categories-store';

const category = (id: string, position: number, parentId?: string): Category =>
  categoryMother.build({ id, name: id, position, parentId, status: 'visible' });

describe(CategoriesStore, () => {
  it('puts categories into each other, in their order', async () => {
    const { store } = await openStore();

    const outline = store
      .tree()
      .map(({ label, children }) => [label, children.map((one) => one.label)]);

    expect(outline).toEqual([
      ['shoes', ['running', 'trail']],
      ['bags', []],
    ]);
  });

  it('never offers to put one into itself', async () => {
    const { store } = await openStore();

    expect(store.homesFor('shoes').map(({ id }) => id)).toEqual(['bags']);
  });

  it('saves only what moved', async () => {
    const { store, repository } = await openStore();
    const [running, trail] = store.below('shoes');

    await store.sort([trail, running]);

    await expect
      .poll(() => store.below('shoes').map(({ id }) => id))
      .toEqual(['trail', 'running']);
    expect(repository.getCategories()).toHaveLength(4);
  });

  it('hides a new one until it is ready', async () => {
    const { store } = await openStore();

    const id = await store.add('Sandals', 'sandals', 'shoes');

    await expect.poll(() => store.below('shoes')).toHaveLength(3);
    expect(store.below('shoes').at(-1)).toMatchObject({
      id,
      status: 'hidden',
      position: 3,
    });
  });

  it('keeps what lost its parent within reach', async () => {
    const { store } = await openStore([category('lost', 1, 'gone')]);

    expect(store.tree().map(({ label }) => label)).toEqual(['lost']);
  });

  async function openStore(
    categories = [
      category('bags', 2),
      category('shoes', 1),
      category('trail', 2, 'shoes'),
      category('running', 1, 'shoes'),
    ],
  ) {
    TestBed.configureTestingModule({
      providers: [provideMarketsFakes(), provideCategoryRepositoryFake()],
    });
    const repository = TestBed.inject(CategoryRepositoryFake);
    repository.setCategories(categories);
    const store = TestBed.inject(CategoriesStore);
    await expect.poll(() => store.isLoaded()).toBe(true);
    return { store, repository };
  }
});
