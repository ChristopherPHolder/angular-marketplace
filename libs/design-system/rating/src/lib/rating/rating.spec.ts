import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { Rating } from './rating';

describe(Rating, () => {
  it('says the rating in words', async () => {
    mountRating(3.5);

    expect(
      await screen.findByRole('img', { name: '3.5 out of 5 stars' }),
    ).toBeTruthy();
  });

  it('fills a star partly', async () => {
    const { getFills } = mountRating(3.5);

    await expect.poll(getFills).toEqual(['100%', '100%', '100%', '50%', '0%']);
  });

  it('keeps to its stars when the value is out of range', async () => {
    const { getFills, value } = mountRating(3.5);

    value.set(9);

    await expect
      .poll(getFills)
      .toEqual(['100%', '100%', '100%', '100%', '100%']);
  });

  it('leaves room for the number of reviews', async () => {
    mountRating(4);

    expect(
      await screen.findByRole('link', { name: '128 reviews' }),
    ).toBeTruthy();
  });
});

function mountRating(initialValue: number) {
  const { componentInstance } = TestBed.createComponent(RatingHost);
  componentInstance.value.set(initialValue);

  return {
    value: componentInstance.value,
    getFills: () =>
      Array.from(
        screen.getByRole('img').querySelectorAll('span'),
        (star) => star.style.inlineSize,
      ),
  };
}

@Component({
  imports: [Rating],
  template: `
    <ds-rating [value]="value()" [label]="value() + ' out of 5 stars'">
      <a href="#reviews">128 reviews</a>
    </ds-rating>
  `,
})
class RatingHost {
  readonly value = signal(0);
}
