import { Component, input, inputBinding, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { Only } from './only';

describe(Only, () => {
  it('says which screen something is for, next to its own classes', async () => {
    const only = signal<'phone' | 'desktop' | undefined>('desktop');
    TestBed.createComponent(Tabs, { bindings: [inputBinding('only', only)] });
    const readClasses = () => screen.getByRole('button').className;
    await expect.poll(readClasses).toBe('tab core-only-desktop');

    only.set(undefined);

    await expect.poll(readClasses).toBe('tab');
  });
});

@Component({
  selector: 'core-tabs',
  imports: [Only],
  template: `<button type="button" class="tab" [coreOnly]="only()">
    Map
  </button>`,
})
class Tabs {
  readonly only = input<'phone' | 'desktop'>();
}
