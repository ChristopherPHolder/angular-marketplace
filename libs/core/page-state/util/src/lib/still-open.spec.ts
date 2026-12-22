import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { injectStillOpen, stillOpen } from './still-open';

describe(stillOpen, () => {
  it('leads to what is still to do, and not to what is done', async () => {
    mountPage();
    const buy = await screen.findByRole('button', { name: 'Choose a size' });

    await userEvent.click(buy);
    expect(document.activeElement).toBe(
      screen.getByRole('button', { name: 'Size 42' }),
    );

    await userEvent.click(screen.getByRole('button', { name: 'Size 42' }));
    await screen.findByRole('button', { name: 'Read the rules' });
  });

  it('leads to the heading where there is nothing to press', async () => {
    mountPage();
    await userEvent.click(
      await screen.findByRole('button', { name: 'Size 42' }),
    );

    await userEvent.click(
      await screen.findByRole('button', { name: 'Read the rules' }),
    );

    expect(document.activeElement).toBe(screen.getByRole('heading'));
  });

  it('waits for nobody who left the page', async () => {
    const { hasWidgets } = mountPage();

    hasWidgets.set(false);

    await screen.findByRole('button', { name: 'Add to bag' });
  });

  function mountPage() {
    return TestBed.createComponent(Page).componentInstance;
  }
});

@Component({
  selector: 'core-sizes',
  template: `<button type="button" (click)="size.set(42)">Size 42</button>`,
})
class Sizes {
  protected readonly size = signal<number | undefined>(undefined);

  constructor() {
    stillOpen('size', () => (this.size() ? undefined : 'Choose a size'));
  }
}

@Component({ selector: 'core-rules', template: '<h2>Rules</h2>' })
class Rules {
  constructor() {
    stillOpen('rules', () => 'Read the rules');
  }
}

@Component({
  selector: 'core-page',
  imports: [Rules, Sizes],
  template: `
    @let next = open.first();
    <button type="button" (click)="next && open.show(next)">
      {{ next?.text ?? 'Add to bag' }}
    </button>
    @if (hasWidgets()) {
      <core-sizes />
      <core-rules />
    }
  `,
})
class Page {
  readonly hasWidgets = signal(true);
  protected readonly open = injectStillOpen();
}
