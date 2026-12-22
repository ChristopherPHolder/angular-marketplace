import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { MasonryItem } from '../masonry-item/masonry-item';
import { Masonry } from './masonry';

describe(Masonry, () => {
  afterEach(() => vi.unstubAllGlobals());

  it('is a list in the order it was given', async () => {
    TestBed.createComponent(Wall);

    await screen.findByRole('list', { name: 'Photos' });

    expect(
      screen.getAllByRole('listitem').map((item) => item.textContent),
    ).toEqual(['Tall', 'Low']);
  });

  it('is only a grouping without a name', async () => {
    const { componentInstance: wall } = TestBed.createComponent(Wall);
    await screen.findByRole('list');

    wall.label.set(undefined);

    await expect.poll(() => screen.queryByRole('list')).toBeNull();
    expect(screen.queryAllByRole('listitem')).toEqual([]);
  });

  it('gives each item the rows it needs', async () => {
    vi.stubGlobal('ResizeObserver', InstantResizeObserver);
    TestBed.createComponent(Wall);

    const [tall] = await screen.findAllByRole('listitem');

    await expect.poll(() => tall.style.gridRowEnd).toBe('span 31');
  });
});

/** jsdom has no layout, so everything is 121 pixels high. */
class InstantResizeObserver {
  constructor(private readonly tell: () => void) {}

  observe(element: HTMLElement): void {
    Object.defineProperty(element, 'offsetHeight', { value: 121 });
    this.tell();
  }

  disconnect(): void {
    // Nothing to stop.
  }
}

@Component({
  imports: [Masonry, MasonryItem],
  template: `
    <ds-masonry [label]="label()">
      <ds-masonry-item>Tall</ds-masonry-item>
      <ds-masonry-item>Low</ds-masonry-item>
    </ds-masonry>
  `,
})
class Wall {
  readonly label = signal<string | undefined>('Photos');
}
