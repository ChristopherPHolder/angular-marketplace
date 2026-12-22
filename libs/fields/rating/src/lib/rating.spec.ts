import { Type, inputBinding, outputBinding, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { RatingDisplay } from './rating-display/rating-display';
import { RatingCardLabel } from './rating-card-label/rating-card-label';
import { RatingFilter } from './rating-filter/rating-filter';
import { RatingFormInput } from './rating-form-input/rating-form-input';
import { RatingComparisonCell } from './rating-comparison-cell/rating-comparison-cell';
import { RatingTableCell } from './rating-table-cell/rating-table-cell';
import { RatingSettings } from './rating-settings/rating-settings';

const attribute: AttributeDefinition = {
  name: 'rating',
  label: 'Rating',
  type: 'rating',
};

describe('fields/rating', () => {
  it.each([
    [{ value: 4.6, count: 1280 }, '4.61,280 ratings'],
    [4, '4'],
    [{ value: 4.25 }, '4.3'],
  ])('writes %j as %j', async (value, text) => {
    const { read } = show(RatingDisplay, value);

    await expect.poll(read).toBe(text);
  });

  it.each([[11], [-1], ['great'], [{ count: 12 }], [null]])(
    'shows nothing instead of %j',
    async (wrong) => {
      const { read, value } = show(RatingDisplay, { value: 4.6, count: 1280 });
      await expect.poll(read).toBe('4.61,280 ratings');

      value.set(wrong);

      await expect.poll(read).toBe('');
    },
  );

  it.each([
    ['card label', RatingCardLabel, { value: 4.6, count: 12 }, '4.6'],
    ['table cell', RatingTableCell, 4.6, '4.6 / 5'],
    ['comparison cell', RatingComparisonCell, 3, '3'],
  ])(
    'fits into a %s, and leaves it empty without a value',
    async (_, component, start, text) => {
      const { read, value } = show(component, start);
      await expect.poll(read).toBe(text);

      value.set({ unexpected: true });

      await expect.poll(read).toBe('');
    },
  );

  it('says the rating in words for people who cannot see stars', async () => {
    show(RatingDisplay, { value: 4.6, count: 1280 });

    await screen.findByRole('img', { name: '4.6 out of 5 stars' });
  });

  it('rates with one press', async () => {
    const changed = edit(RatingFormInput);

    await userEvent.click(
      await screen.findByRole('radio', { name: 'Very good' }),
    );

    expect(changed).toHaveBeenLastCalledWith({ value: 4 });
  });

  it('filters by "4 stars and up"', async () => {
    const changed = edit(RatingFilter);

    await userEvent.click(
      await screen.findByRole('radio', { name: /^4\sstars\sand\sup$/ }),
    );
    expect(changed).toHaveBeenLastCalledWith({ min: 4 });

    await userEvent.click(screen.getByRole('radio', { name: 'Any' }));
    expect(changed).toHaveBeenLastCalledWith(undefined);
  });

  it('gives as many stars as the market has names for', async () => {
    const changed = edit(RatingSettings);

    await userEvent.click(
      await screen.findByRole('button', { name: 'Remove Very good' }),
    );
    expect(changed).toHaveBeenLastCalledWith(
      expect.objectContaining({
        options: ['Poor', 'Fair', 'Good', 'Excellent'],
      }),
    );

    edit(RatingFormInput, undefined, { options: ['Bad', 'Fine', 'Great'] });
    await expect.poll(() => screen.queryAllByRole('radio').length).toBe(3);
  });

  function show(
    component: Type<unknown>,
    start: unknown,
    changes: Partial<AttributeDefinition> = {},
  ) {
    const value = signal(start);
    const { nativeElement } = TestBed.createComponent(component, {
      bindings: [
        inputBinding('attribute', () => ({ ...attribute, ...changes })),
        inputBinding('value', value),
      ],
    });
    const element = nativeElement as HTMLElement;
    return {
      value,
      read: () => element.textContent.replace(/\s+/g, ' ').trim(),
    };
  }

  /** Hands every change back in, as a form does. */
  function edit(
    component: Type<unknown>,
    start?: unknown,
    changes: Partial<AttributeDefinition> = {},
  ) {
    const value = signal(start);
    const changed = vi.fn();
    TestBed.createComponent(component, {
      bindings: [
        inputBinding('attribute', () => ({ ...attribute, ...changes })),
        inputBinding('value', value),
        outputBinding('valueChange', (next) => {
          value.set(next);
          changed(next);
        }),
      ],
    });
    return changed;
  }
});
