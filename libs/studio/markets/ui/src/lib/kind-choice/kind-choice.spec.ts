import { inputBinding, outputBinding, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { KindChoice } from './kind-choice';

describe(KindChoice, () => {
  it('starts with all of them, and forgets kinds that are gone', async () => {
    const seen: (readonly string[] | undefined)[] = [];
    const chosen = signal<readonly string[] | undefined>(undefined);
    TestBed.createComponent(KindChoice, {
      bindings: [
        inputBinding('legend', () => 'For'),
        inputBinding('chosen', chosen),
        inputBinding('kinds', () => [
          { name: 'shoe', label: 'Shoe' },
          { name: 'bag', label: 'Bag' },
        ]),
        outputBinding<readonly string[] | undefined>('changed', (now) => {
          seen.push(now);
          chosen.set(now && [...now, 'gone']);
        }),
      ],
    });
    const all = await screen.findByRole('switch', {
      name: 'Everything sold here',
    });

    await userEvent.click(all);
    await userEvent.click(await screen.findByRole('checkbox', { name: 'Bag' }));
    await userEvent.click(all);

    expect(seen).toEqual([['shoe', 'bag'], ['shoe'], undefined]);
  });
});
