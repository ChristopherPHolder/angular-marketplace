import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { Badge, BadgeTone } from './badge';

describe(Badge, () => {
  it('shows its content', async () => {
    mountBadge();

    expect(await screen.findByText('Sold')).toBeDefined();
  });

  it('changes tone with the state it stands for', async () => {
    const { tone, getBadge } = mountBadge();

    tone.set('danger');

    await expect.poll(() => getBadge().dataset['tone']).toBe('danger');
  });

  it('keeps the dot out of what is read aloud', async () => {
    const { dot, getHidden } = mountBadge();
    expect(getHidden()).toBeNull();

    dot.set(true);

    await expect.poll(getHidden).not.toBeNull();
    expect(screen.getByText('Sold').textContent?.trim()).toBe('Sold');
  });
});

function mountBadge() {
  const tone = signal<BadgeTone>('neutral');
  const dot = signal(false);

  @Component({
    imports: [Badge],
    template: `<ds-badge [tone]="tone()" [dot]="dot()">Sold</ds-badge>`,
  })
  class Host {
    protected readonly tone = tone;
    protected readonly dot = dot;
  }

  TestBed.createComponent(Host);

  return {
    tone,
    dot,
    getBadge: () => screen.getByText('Sold'),
    getHidden: () => document.querySelector('[aria-hidden=true]'),
  };
}
