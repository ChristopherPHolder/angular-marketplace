import { signal, twoWayBinding, inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { LayoutChoice } from './layout-choice';

describe(LayoutChoice, () => {
  it('changes to the one somebody picks', async () => {
    const value = signal<string | undefined>('side-menu');
    TestBed.createComponent(LayoutChoice, {
      bindings: [
        inputBinding('label', () => 'Frame'),
        inputBinding('layouts', () => [
          { value: 'side-menu', label: 'Side menu' },
          { value: 'bottom-tabs', label: 'Bottom tabs' },
        ]),
        twoWayBinding('value', value),
      ],
    });
    const menu = await screen.findByRole('radio', { name: 'Side menu' });
    expect(menu).toHaveProperty('checked', true);

    await userEvent.click(screen.getByRole('radio', { name: 'Bottom tabs' }));

    expect(value()).toBe('bottom-tabs');
  });
});
