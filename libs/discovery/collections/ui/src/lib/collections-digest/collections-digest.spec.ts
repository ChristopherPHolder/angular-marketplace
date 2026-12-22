import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import {
  Collection,
  collectionTitle,
} from '@marketplace/entities/collection/model';
import { collectionMother } from '@marketplace/entities/collection/testing';
import { CollectionsDigest } from '../collections-digest/collections-digest';

describe(CollectionsDigest, () => {
  it('counts all, and names the last ones', async () => {
    const newest = collectionMother.list(2);
    mountCollectionsDigest(1204, newest);

    expect(await screen.findByText('1,204')).toBeInstanceOf(HTMLElement);
    expect(
      screen.getAllByRole('listitem').map((item) => item.textContent),
    ).toEqual(newest.map(collectionTitle));
  });

  function mountCollectionsDigest(
    total: number,
    newest: readonly Collection[],
  ) {
    TestBed.createComponent(CollectionsDigest, {
      bindings: [
        inputBinding('total', () => total),
        inputBinding('newest', () => newest),
      ],
    });
  }
});
