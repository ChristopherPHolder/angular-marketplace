import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { PageSkeleton } from './page-skeleton';

describe(PageSkeleton, () => {
  it('says once that the page is loading', async () => {
    mountSkeleton();

    const status = await screen.findByRole('status');

    await expect
      .poll(() => status.textContent?.trim())
      .toBe('Loading the page');
  });

  it('draws every part of both grids once, where it is', async () => {
    const { readParts } = mountSkeleton();

    await expect.poll(readParts).toEqual([
      ['media', 'block core-only-desktop'],
      ['main', 'lines text'],
      ['bar', 'block core-only-phone'],
    ]);
  });
});

function mountSkeleton() {
  const { nativeElement } = TestBed.createComponent(PageSkeleton, {
    bindings: [
      inputBinding(
        'desktop',
        () => `'media media' 400px '. main' 1fr / 1fr 384px`,
      ),
      inputBinding('phone', () => `'main' 1fr 'bar' 56px / 1fr`),
      inputBinding('looks', () => ({ main: 'lines' })),
    ],
  });

  return {
    readParts: () =>
      [
        ...(nativeElement as HTMLElement).querySelectorAll<HTMLElement>(
          'ds-skeleton',
        ),
      ].map((part) => [
        part.style.gridArea.split(' ')[0],
        [...part.classList].sort().join(' '),
      ]),
  };
}
