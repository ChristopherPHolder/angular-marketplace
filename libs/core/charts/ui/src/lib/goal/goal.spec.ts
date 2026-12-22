import { inputBinding, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { Goal } from './goal';

describe(Goal, () => {
  it('says how much there is and what is left', async () => {
    const { read } = mountGoal();

    await expect.poll(read).toContain('12 photos added');
    expect(read()).toContain('8 photos to go');
    expect(read()).toContain('20 photos');
  });

  it('says so when nothing is left', async () => {
    const { value, read } = mountGoal();
    await expect.poll(read).toContain('to go');

    value.set(23);

    await expect.poll(read).toContain('That’s all of it');
    expect(read()).not.toContain('to go');
  });

  it('tells screen readers how far it is', async () => {
    mountGoal();

    const bar = await screen.findByRole('progressbar', { name: 'Photos' });

    expect(bar.getAttribute('aria-valuenow')).toBe('12');
    expect(bar.getAttribute('aria-valuemax')).toBe('20');
  });

  function mountGoal() {
    const value = signal(12);
    const { nativeElement } = TestBed.createComponent(Goal, {
      bindings: [
        inputBinding('label', () => 'Photos'),
        inputBinding('value', value),
        inputBinding('target', () => 20),
        inputBinding('unit', () => 'photos'),
        inputBinding('reached', () => 'added'),
      ],
    });
    const host = nativeElement as HTMLElement;
    return {
      value,
      read: () => host.textContent.replaceAll(/\s+/g, ' '),
    };
  }
});
