import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { EmptyState } from './empty-state';

describe(EmptyState, () => {
  it('fits its heading in with the ones around it', async () => {
    TestBed.createComponent(EmptyBag);

    expect(
      await screen.findByRole('heading', {
        name: 'Your bag is empty',
        level: 3,
      }),
    ).toBeTruthy();
  });

  it('explains it and offers a way on, in that order', async () => {
    TestBed.createComponent(EmptyBag);

    const text = await screen.findByText('Things you add show up here.');
    const action = screen.getByRole('link', { name: 'Keep looking' });

    expect(text.compareDocumentPosition(action)).toBe(
      Node.DOCUMENT_POSITION_FOLLOWING,
    );
  });

  it('lets a picture replace the icon', async () => {
    TestBed.createComponent(EmptySearch);

    const picture = await screen.findByRole('img', { name: 'A lost explorer' });

    expect(picture.parentElement?.querySelector('ds-icon')).toBeNull();
  });
});

@Component({
  imports: [EmptyState],
  template: `
    <ds-empty-state heading="Your bag is empty" icon="bag" [level]="3">
      <a slot="actions" href="/search">Keep looking</a>
      Things you add show up here.
    </ds-empty-state>
  `,
})
class EmptyBag {}

@Component({
  imports: [EmptyState],
  template: `
    <ds-empty-state heading="Nothing found" icon="search">
      <img slot="picture" src="/explorer.svg" alt="A lost explorer" />
    </ds-empty-state>
  `,
})
class EmptySearch {}
