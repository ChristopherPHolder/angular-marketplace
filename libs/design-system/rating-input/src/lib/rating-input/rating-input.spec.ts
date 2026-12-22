import {
  inputBinding,
  outputBinding,
  signal,
  twoWayBinding,
} from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { RatingInput } from './rating-input';

describe(RatingInput, () => {
  it('rates with the star that was clicked and says what it means', async () => {
    const { rating } = mountRatingInput();

    await userEvent.click(await screen.findByRole('radio', { name: 'Good' }));

    expect(rating()).toBe(3);
    expect(await screen.findByText('Good')).toBeTruthy();
  });

  it('previews a rating under the mouse without keeping it', async () => {
    const { rating } = mountRatingInput();
    const great = await screen.findByRole('radio', { name: 'Great' });

    await userEvent.hover(great);
    expect(await screen.findByText('Great')).toBeTruthy();
    await userEvent.unhover(great);

    await expect.poll(() => screen.queryByText('Great')).toBeNull();
    expect(rating()).toBe(0);
  });

  it('rates with the keyboard', async () => {
    const { rating } = mountRatingInput();
    await screen.findByRole('radiogroup', { name: 'Your rating' });

    await userEvent.tab();
    await userEvent.keyboard(' {ArrowRight}');

    expect(rating()).toBe(2);
  });

  it('is touched once somebody leaves it', async () => {
    const { touchSpy } = mountRatingInput();
    await userEvent.click(await screen.findByRole('radio', { name: 'Good' }));
    expect(touchSpy).not.toHaveBeenCalled();

    await userEvent.tab();

    expect(touchSpy).toHaveBeenCalledOnce();
  });
});

function mountRatingInput() {
  const rating = signal(0);
  const touchSpy = vi.fn<() => void>();

  TestBed.createComponent(RatingInput, {
    bindings: [
      twoWayBinding('value', rating),
      inputBinding('label', () => 'Your rating'),
      inputBinding('optionLabels', () => ['Bad', 'Fair', 'Good', 'Great']),
      outputBinding('touch', touchSpy),
    ],
  });

  return { rating, touchSpy };
}
