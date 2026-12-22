import {
  Binding,
  Type,
  inputBinding,
  signal,
  twoWayBinding,
} from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { categoryMother } from '@marketplace/entities/category/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { CategoryCard } from './category-card/category-card';
import { CategoryHeader } from './category-header/category-header';
import { CategoryHoverCard } from './category-hover-card/category-hover-card';
import { CategoryLabel } from './category-label/category-label';
import { CategoryPicker } from './category-picker/category-picker';
import { CategoryRow } from './category-row/category-row';
import { CategorySkeleton } from './category-skeleton/category-skeleton';
import { CategorySummary } from './category-summary/category-summary';
import { CategoryTile } from './category-tile/category-tile';

import { provideRouter } from '@angular/router';

describe('the views of a category', () => {
  it('shows a card with a link to it', async () => {
    mount(CategoryCard, 'somewhere');

    const link = await screen.findByRole('link', { name: 'Comet' });

    expect(link.getAttribute('href')).toBe('/orbit/somewhere');
    expect(screen.getAllByText('Hidden').length).toBeGreaterThan(0);
  });

  it.each<[string, Type<unknown>]>([
    ['row', CategoryRow],
    ['tile', CategoryTile],
  ])('shows its name in a %s, also without a link', async (_, view) => {
    mount(view);

    expect((await screen.findAllByText('Comet')).length).toBeGreaterThan(0);

    expect(screen.queryByRole('link')).toBeNull();
  });

  it('is the heading of its page', async () => {
    mount(CategoryHeader);

    expect(
      await screen.findByRole('heading', { level: 1, name: 'Comet' }),
    ).toBeTruthy();
  });

  it('says where it stands', async () => {
    mount(CategoryLabel);

    expect(await screen.findByText('Hidden')).toBeTruthy();
  });

  it('says nothing about it while everything is as usual', async () => {
    mount(CategoryCard, 'somewhere', { isUsual: true });

    await screen.findByRole('link', { name: 'Comet' });

    // Not by its word: a date can be called "Published" as well.
    expect(document.querySelector('entity-category-label')).toBeNull();
  });

  it('lists everything known, and leaves out the rest', async () => {
    mount(CategorySummary);

    expect(await screen.findAllByText('Comet')).toBeTruthy();
    expect(screen.queryByText('undefined')).toBeNull();
  });

  it('tells more when somebody reaches it, until they press escape', async () => {
    mount(CategoryHoverCard);
    await expect
      .poll(() => screen.queryAllByText(/Comet|€/).length)
      .toBeGreaterThan(0);
    expect(screen.queryByRole('tooltip')).toBeNull();

    await userEvent.tab();
    expect(await screen.findByRole('tooltip')).toBeTruthy();
    await userEvent.keyboard('{Escape}');

    await expect.poll(() => screen.queryByRole('tooltip')).toBeNull();
  });

  it('picks one by typing', async () => {
    const value = signal('');
    const categories = [
      categoryMother.build({ id: 'demo:1', name: 'Comet', status: 'hidden' }),
      categoryMother.build({ id: 'demo:2', name: 'Zephyr', status: 'hidden' }),
    ];
    TestBed.createComponent(CategoryPicker, {
      bindings: [
        inputBinding('categories', () => categories),
        inputBinding('label', () => 'Which one'),
        twoWayBinding('value', value),
      ],
    });

    await userEvent.type(
      await screen.findByRole('combobox', { name: 'Which one' }),
      'zeph',
    );
    await userEvent.click(
      await screen.findByRole('option', { name: /Zephyr/ }),
    );

    await expect.poll(value).toBe('demo:2');
  });

  it('says once that they are loading', async () => {
    TestBed.createComponent(CategorySkeleton, {
      bindings: [
        inputBinding('count', () => 3),
        inputBinding('like', () => 'row'),
      ],
    });

    const text = await screen.findByText('Loading categories');

    expect(screen.getAllByRole('status')).toEqual([
      text.closest('[role=status]'),
    ]);
  });
});

function mount(view: Type<unknown>, link?: string, { isUsual = false } = {}) {
  const category = categoryMother.build({
    ...{ id: 'demo:1', name: 'Comet', status: 'hidden' },
    ...(isUsual && { status: 'visible' }),
  });
  TestBed.configureTestingModule({
    providers: [provideRouter([]), provideMarket({ market: 'orbit' })],
  });
  const bindings: Binding[] = [inputBinding('category', () => category)];
  if (link) bindings.push(inputBinding('link', () => link));
  TestBed.createComponent(view, { bindings });
}
