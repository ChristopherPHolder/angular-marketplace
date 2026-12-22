import { signal, twoWayBinding, inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { RangeFilter } from './range-filter';

describe(RangeFilter, () => {
  it('narrows down with one end alone', async () => {
    const value = mountRange();

    await userEvent.type(await screen.findByLabelText('From'), '100{Tab}');

    expect(value()).toBe('100..');
  });

  it('shows what was asked for, and opens an end again', async () => {
    const value = mountRange('100..500');
    const to = await screen.findByLabelText('to');
    expect(to).toHaveProperty('value', '500');

    await userEvent.clear(to);
    await userEvent.tab();

    expect(value()).toBe('100..');
  });

  it('understands two ends the wrong way round', async () => {
    const value = mountRange('900..');

    await userEvent.type(await screen.findByLabelText('to'), '1000{Tab}');
    expect(value()).toBe('900..1000');

    await userEvent.clear(screen.getByLabelText('to'));
    await userEvent.type(screen.getByLabelText('to'), '80{Tab}');
    expect(value()).toBe('80..900');
  });

  function mountRange(start = '') {
    const value = signal(start);
    TestBed.createComponent(RangeFilter, {
      bindings: [
        inputBinding('label', () => 'Price'),
        twoWayBinding('value', value),
      ],
    });
    return value.asReadonly();
  }
});
