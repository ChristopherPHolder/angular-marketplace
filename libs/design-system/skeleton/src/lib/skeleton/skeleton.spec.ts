import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { SkeletonGroup } from '../skeleton-group/skeleton-group';
import { Skeleton } from './skeleton';

describe(Skeleton, () => {
  it('draws one bar per line of text', async () => {
    const { countBars } = mountSkeletons();

    await expect.poll(() => countBars('text')).toBe(3);
  });

  it('ignores lines for shapes that have none', async () => {
    const { countBars } = mountSkeletons();

    await expect.poll(() => countBars('picture')).toBe(1);
  });

  it('takes the size of what it stands for', async () => {
    mountSkeletons();

    const picture = await screen.findByTestId('picture');

    await expect.poll(() => picture.style.inlineSize).toBe('120px');
  });

  it('announces what is loading once and hides the bars', async () => {
    mountSkeletons();

    const status = await screen.findByRole('status');

    await expect.poll(() => status.textContent?.trim()).toBe('Loading reviews');
    expect(screen.getByTestId('text').ariaHidden).toBe('true');
  });
});

function mountSkeletons() {
  TestBed.createComponent(SkeletonHost);

  return {
    countBars: (testId: string) =>
      screen.queryByTestId(testId)?.childElementCount,
  };
}

@Component({
  imports: [Skeleton, SkeletonGroup],
  template: `
    <ds-skeleton-group label="Loading reviews">
      <ds-skeleton data-testid="text" [lines]="3" />
      <ds-skeleton
        data-testid="picture"
        shape="block"
        width="120px"
        ratio="4 / 3"
        [lines]="3"
      />
    </ds-skeleton-group>
  `,
})
class SkeletonHost {}
