import { inputBinding, outputBinding, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { NumberSetting } from './number-setting';

describe(NumberSetting, () => {
  it('leaves something open when it is empty', async () => {
    const seen = open(7);
    const field = await screen.findByLabelText(/^Days/);

    await userEvent.clear(field);
    await userEvent.type(field, '14');

    expect(seen).toEqual([undefined, 1, 14]);
  });

  it('waits until a number is in reach', async () => {
    const seen = open(undefined);

    await userEvent.type(await screen.findByLabelText(/^Days/), '300');

    expect(seen).toEqual([3, 30]);
  });

  function open(start: number | undefined) {
    const seen: (number | undefined)[] = [];
    const value = signal(start);
    TestBed.createComponent(NumberSetting, {
      bindings: [
        inputBinding('label', () => 'Days'),
        inputBinding('value', value),
        inputBinding('max', () => 90),
        outputBinding<number | undefined>('changed', (now) => {
          seen.push(now);
          value.set(now);
        }),
      ],
    });
    return seen;
  }
});
