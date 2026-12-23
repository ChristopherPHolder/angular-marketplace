import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { TellingColors } from './telling-colors';

describe(TellingColors, () => {
  it('says which colors only some people can tell apart', async () => {
    const theme = { 'color-success': '#5b7a1c', 'color-warning': '#a35d00' };
    TestBed.createComponent(TellingColors, {
      bindings: [inputBinding('theme', () => theme)],
    });
    TestBed.tick();
    expect(
      screen.getByText(/Good news and Warnings look the same/),
    ).toBeTruthy();

    await userEvent.selectOptions(screen.getByRole('combobox'), 'tritanopia');

    expect(screen.queryByText(/Good news and Warnings/)).toBeNull();
  });
});
