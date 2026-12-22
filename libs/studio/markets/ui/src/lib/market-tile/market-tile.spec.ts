import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { MarketTile } from './market-tile';

describe(MarketTile, () => {
  it('wears the colors of its market', () => {
    const { host } = mountTile({ 'color-primary': '#0f766e', radius: '2px' });

    expect(host.style.getPropertyValue('--sign')).toBe('#0f766e');
    expect(host.style.getPropertyValue('--sign-radius')).toBe('2px');
    expect(screen.getByText('Sole Trade')).toBeInstanceOf(HTMLElement);
  });

  it('is read without the letter on its sign', () => {
    mountTile({});

    expect(screen.getByText('S').getAttribute('aria-hidden')).toBe('true');
  });

  function mountTile(theme: Record<string, string>) {
    const { nativeElement } = TestBed.createComponent(MarketTile, {
      bindings: [
        inputBinding('name', () => 'Sole Trade'),
        inputBinding('theme', () => theme),
      ],
    });
    TestBed.tick();
    return { host: nativeElement as HTMLElement };
  }
});
