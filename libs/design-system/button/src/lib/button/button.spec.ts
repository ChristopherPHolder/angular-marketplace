import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { Button } from './button';

describe(Button, () => {
  it('passes clicks on', async () => {
    const { pressed, getButton } = await mountButton();

    await userEvent.click(getButton());

    expect(pressed).toHaveBeenCalledOnce();
  });

  it('ignores the mouse and the keyboard while loading', async () => {
    const { pressed, loading, getButton } = await mountButton();
    loading.set(true);
    await expect.poll(() => getButton().ariaBusy).toBe('true');

    await userEvent.click(getButton());
    await userEvent.keyboard('{Enter}');

    expect(pressed).not.toHaveBeenCalled();
  });

  it('keeps focus and name while loading', async () => {
    const { loading, getButton } = await mountButton();
    getButton().focus();

    loading.set(true);

    await expect.poll(() => getButton().ariaBusy).toBe('true');
    expect(document.activeElement).toBe(getButton());
  });

  it('makes a link look like a button and stay a link', async () => {
    await mountButton();

    const link = screen.getByRole('link', { name: 'Details' });

    await expect.poll(() => link.dataset['variant']).toBe('ghost');
  });
});

async function mountButton() {
  const loading = signal(false);
  const pressed = vi.fn<() => void>();

  @Component({
    imports: [Button],
    template: `
      <button dsButton type="button" [loading]="loading()" (click)="pressed()">
        Buy now
      </button>
      <a dsButton variant="ghost" href="/details">Details</a>
    `,
  })
  class Host {
    protected readonly loading = loading;
    protected readonly pressed = pressed;
  }

  TestBed.createComponent(Host);
  const getButton = () => screen.getByRole('button', { name: 'Buy now' });
  await expect.poll(getButton).toBeDefined();

  return { loading, pressed, getButton };
}
