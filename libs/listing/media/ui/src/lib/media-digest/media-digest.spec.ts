import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import {
  MediaAsset,
  mediaAssetTitle,
} from '@marketplace/entities/media-asset/model';
import { mediaAssetMother } from '@marketplace/entities/media-asset/testing';
import { MediaDigest } from '../media-digest/media-digest';

describe(MediaDigest, () => {
  it('counts all, and names the last ones', async () => {
    const newest = mediaAssetMother.list(2);
    mountMediaDigest(1204, newest);

    expect(await screen.findByText('1,204')).toBeInstanceOf(HTMLElement);
    expect(
      screen.getAllByRole('listitem').map((item) => item.textContent),
    ).toEqual(newest.map(mediaAssetTitle));
  });

  function mountMediaDigest(total: number, newest: readonly MediaAsset[]) {
    TestBed.createComponent(MediaDigest, {
      bindings: [
        inputBinding('total', () => total),
        inputBinding('newest', () => newest),
      ],
    });
  }
});
