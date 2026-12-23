import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { ShortcutList } from './shortcut-list';

describe(ShortcutList, () => {
  it('writes keys the way they look on a keyboard', async () => {
    TestBed.createComponent(ShortcutList, {
      bindings: [
        inputBinding('label', () => 'Keys'),
        inputBinding('shortcuts', () => [
          { key: 'a', label: 'Approve' },
          { key: 'ArrowDown', label: 'Next' },
        ]),
      ],
    });

    const keys = await screen.findAllByRole('term');
    const does = screen.getAllByRole('definition');

    expect(keys.map((key) => key.textContent?.trim())).toEqual(['A', '↓']);
    expect(does.map((one) => one.textContent)).toEqual(['Approve', 'Next']);
  });
});
