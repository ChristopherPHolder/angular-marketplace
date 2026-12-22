import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { Guide, guideTitle } from '@marketplace/entities/guide/model';
import { guideMother } from '@marketplace/entities/guide/testing';
import { GuidesDigest } from '../guides-digest/guides-digest';

describe(GuidesDigest, () => {
  it('counts all, and names the last ones', async () => {
    const newest = guideMother.list(2);
    mountGuidesDigest(1204, newest);

    expect(await screen.findByText('1,204')).toBeInstanceOf(HTMLElement);
    expect(
      screen.getAllByRole('listitem').map((item) => item.textContent),
    ).toEqual(newest.map(guideTitle));
  });

  function mountGuidesDigest(total: number, newest: readonly Guide[]) {
    TestBed.createComponent(GuidesDigest, {
      bindings: [
        inputBinding('total', () => total),
        inputBinding('newest', () => newest),
      ],
    });
  }
});
