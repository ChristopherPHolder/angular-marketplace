import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { Category } from '@marketplace/entities/category/model';
import {
  CategoryRepositoryFake,
  categoryMother,
  provideCategoryRepositoryFake,
} from '@marketplace/entities/category/testing';
import { provideMarketsFakes } from '@marketplace/studio/markets/testing';
import { CategoriesPage } from './categories-page';

describe(CategoriesPage, () => {
  it('changes a category for everybody at once', async () => {
    const repository = openPage();

    await choose('Shoes');
    const name = screen.getByRole('textbox', { name: /^Name/ });
    await userEvent.clear(name);
    await userEvent.type(name, 'Sneakers');
    await userEvent.click(screen.getByRole('checkbox', { name: 'Sneaker' }));
    await userEvent.click(
      screen.getByRole('button', { name: 'Save the category' }),
    );

    await expect
      .poll(() => repository.getCategories()[0])
      .toMatchObject({ name: 'Sneakers', path: 'shoes', types: ['sneaker'] });
  });

  it('refuses an address that is taken', async () => {
    const repository = openPage();

    await choose('Shoes');
    const path = screen.getByRole('textbox', { name: /In the address/ });
    await userEvent.clear(path);
    await userEvent.type(path, 'bags');
    await userEvent.click(
      screen.getByRole('button', { name: 'Save the category' }),
    );

    expect(
      (await screen.findAllByText(/Another category has this address/))[0],
    ).toBeTruthy();
    expect(repository.getCategories()[0].path).toBe('shoes');
  });

  it('starts a new one in the category that is open', async () => {
    const repository = openPage();

    await choose('Shoes');
    await userEvent.click(
      screen.getByRole('button', { name: 'New category in Shoes' }),
    );

    expect(
      await screen.findByRole('heading', { name: 'New category' }),
    ).toBeTruthy();
    expect(
      repository.getCategories().find(({ name }) => name === 'New category'),
    ).toMatchObject({ parentId: 'demo:1', status: 'hidden' });
  });

  it('deletes only what is empty', async () => {
    const repository = openPage();

    await choose('Shoes');
    expect(
      screen.queryByRole('button', { name: 'Delete this category' }),
    ).toBeNull();
    await choose('Bags');
    await userEvent.click(
      screen.getByRole('button', { name: 'Delete this category' }),
    );

    await expect.poll(() => repository.getCategories()).toHaveLength(1);
  });

  it('says when saving didn’t work', async () => {
    const repository = openPage();

    await choose('Shoes');
    repository.refuse(503);
    await userEvent.click(
      screen.getByRole('button', { name: 'Save the category' }),
    );

    expect(await screen.findByText(/That didn’t work/)).toBeTruthy();
  });

  const choose = async (name: string) =>
    userEvent.click(
      await screen.findByRole('treeitem', { name: new RegExp(`^${name}`) }),
    );

  function openPage() {
    const category = (changes: Partial<Category>) =>
      categoryMother.build({
        parentId: undefined,
        status: 'visible',
        types: [],
        ...changes,
      });
    TestBed.configureTestingModule({
      providers: [provideMarketsFakes(), provideCategoryRepositoryFake()],
    });
    const repository = TestBed.inject(CategoryRepositoryFake);
    repository.setCategories([
      category({
        id: 'demo:1',
        name: 'Shoes',
        path: 'shoes',
        position: 1,
        listings: 4,
      }),
      category({
        id: 'demo:2',
        name: 'Bags',
        path: 'bags',
        position: 2,
        listings: 0,
      }),
    ]);
    TestBed.createComponent(CategoriesPage);
    return repository;
  }
});
