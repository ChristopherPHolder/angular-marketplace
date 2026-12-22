import { inputBinding, outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { ChoiceRow } from './choice-row';

describe(ChoiceRow, () => {
  it('hands over what somebody chose', async () => {
    TestBed.configureTestingModule({ providers: [provideMarket()] });
    const chosen = vi.fn<(value: string) => void>();
    TestBed.createComponent(ChoiceRow, {
      bindings: [
        inputBinding('label', () => 'Opening menus'),
        inputBinding('value', () => 'click'),
        inputBinding('choices', () => [
          { value: 'click', label: 'Click' },
          { value: 'hover', label: 'Hover' },
        ]),
        outputBinding('chosen', chosen),
      ],
    });

    await userEvent.selectOptions(
      await screen.findByRole('combobox', { name: 'Opening menus' }),
      'Hover',
    );

    expect(chosen).toHaveBeenCalledExactlyOnceWith('hover');
  });
});
