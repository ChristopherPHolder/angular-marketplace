import { Component, input, inputBinding, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { Shown, ShownState } from '@marketplace/product/basics/util';
import { Frame } from './frame';

describe(Frame, () => {
  it('puts a heading above what there is', async () => {
    mountFrame();

    expect(await screen.findByText('Seven of nine')).toBeInstanceOf(
      HTMLElement,
    );
    expect(screen.getByRole('heading').textContent).toBe('How worn it is');
  });

  it('leaves the heading out where a tab says it already', async () => {
    mountFrame({ label: 'Wear' });

    await screen.findByText('Seven of nine');
    expect(screen.queryByRole('heading')).toBeNull();
  });

  it('creates nothing until there is something', async () => {
    const { state } = mountFrame({ state: signal<ShownState>('loading') });
    await screen.findByText('Loading');
    expect(screen.queryByText('Seven of nine')).toBeNull();

    state.set('shown');

    expect(await screen.findByText('Seven of nine')).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('can be tried again', async () => {
    const { retry } = mountFrame({ state: signal<ShownState>('failed') });

    await userEvent.click(
      await screen.findByRole('button', { name: 'Try again' }),
    );

    expect(retry).toHaveBeenCalledOnce();
  });

  it.each([
    ['empty', 'The seller hasn’t said anything about this yet'],
    ['nowhere', 'Open a listing to see this'],
  ] as const)('says why it is %s', async (state, words) => {
    mountFrame({ state: signal<ShownState>(state) });

    expect(await screen.findByText(words)).toBeInstanceOf(HTMLElement);
  });

  function mountFrame({
    state = signal<ShownState>('shown'),
    label,
  }: { state?: ReturnType<typeof signal<ShownState>>; label?: string } = {}) {
    const retry = vi.fn();
    const shown: Shown = { state, label, retry };
    TestBed.createComponent(Wear, {
      bindings: [inputBinding('of', () => shown)],
    });
    return { state, retry };
  }
});

@Component({
  selector: 'product-wear',
  imports: [Frame],
  template: `<product-frame [of]="of()" heading="How worn it is">
    <ng-template>Seven of nine</ng-template>
  </product-frame>`,
})
class Wear {
  readonly of = input.required<Shown>();
}
