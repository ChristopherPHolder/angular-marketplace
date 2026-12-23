import { inputBinding, outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { MeasureFields, Measured } from './measure-fields';

describe(MeasureFields, () => {
  it('explains how to measure, and shows what is known', () => {
    mount('cm');

    const wrist = screen.getByRole<HTMLInputElement>('textbox', {
      name: /^Wrist/,
    });
    expect(wrist.value).toBe('17.5');
    expect(screen.getByText(/Where you want to wear it/)).toBeTruthy();
  });

  it('takes inches, and gives centimeters', async () => {
    const measured = mount('in');
    const wrist = screen.getByRole<HTMLInputElement>('textbox', {
      name: /^Wrist/,
    });
    expect(wrist.value).toBe('6.89');

    await userEvent.clear(wrist);
    await userEvent.type(wrist, '7,5{Tab}');
    await userEvent.clear(wrist);
    await userEvent.tab();

    expect(measured).toEqual([
      { name: 'wrist', value: 19.05 },
      { name: 'wrist' },
    ]);
  });

  function mount(unit: 'cm' | 'in') {
    const measured: Measured[] = [];
    TestBed.createComponent(MeasureFields, {
      bindings: [
        inputBinding('of', () => [
          { name: 'wrist', label: 'Wrist', type: 'number', unit: 'cm' },
        ]),
        inputBinding('mine', () => ({ wrist: 17.5 })),
        inputBinding('unit', () => unit),
        outputBinding<Measured>('measured', (one) => measured.push(one)),
      ],
    });
    TestBed.tick();
    return measured;
  }
});
