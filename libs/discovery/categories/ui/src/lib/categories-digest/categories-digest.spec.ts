import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { Category, categoryTitle } from '@marketplace/entities/category/model';
import { categoryMother } from '@marketplace/entities/category/testing';
import { CategoriesDigest } from '../categories-digest/categories-digest';

describe(CategoriesDigest, () => {
  it('counts all, and names the last ones', async () => {
    const newest = categoryMother.list(2);
    mountCategoriesDigest(1204, newest);

    expect(await screen.findByText('1,204')).toBeInstanceOf(HTMLElement);
    expect(
      screen.getAllByRole('listitem').map((item) => item.textContent),
    ).toEqual(newest.map(categoryTitle));
  });

  function mountCategoriesDigest(total: number, newest: readonly Category[]) {
    TestBed.createComponent(CategoriesDigest, {
      bindings: [
        inputBinding('total', () => total),
        inputBinding('newest', () => newest),
      ],
    });
  }
});
