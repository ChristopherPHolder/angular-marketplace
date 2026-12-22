import { outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { ReviewsFilter } from '../reviews-filter/reviews-filter';

describe(ReviewsFilter, () => {
  it('narrows down to one, and back to all', async () => {
    const valueChange = mountReviewsFilter();

    await userEvent.click(
      await screen.findByRole('radio', { name: 'Published' }),
    );
    await userEvent.click(screen.getByRole('radio', { name: 'All' }));

    expect(valueChange.mock.calls).toEqual([['published'], ['']]);
  });

  function mountReviewsFilter() {
    const valueChange = vi.fn<(value: string) => void>();
    TestBed.createComponent(ReviewsFilter, {
      bindings: [outputBinding('valueChange', valueChange)],
    });
    return valueChange;
  }
});
