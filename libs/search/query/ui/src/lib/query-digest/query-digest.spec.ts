import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { Category, categoryTitle } from '@marketplace/entities/category/model';
import { categoryMother } from '@marketplace/entities/category/testing';
import { QueryDigest } from '../query-digest/query-digest';

describe(QueryDigest, () => {
  it('counts all, and names the last ones', async () => {
    const newest = categoryMother.list(2);
    mountQueryDigest(1204, newest);

    expect(await screen.findByText('1,204')).toBeInstanceOf(HTMLElement);
    expect(
      screen.getAllByRole('listitem').map((item) => item.textContent),
    ).toEqual(newest.map(categoryTitle));
  });

  function mountQueryDigest(total: number, newest: readonly Category[]) {
    TestBed.createComponent(QueryDigest, {
      bindings: [
        inputBinding('total', () => total),
        inputBinding('newest', () => newest),
      ],
    });
  }
});
