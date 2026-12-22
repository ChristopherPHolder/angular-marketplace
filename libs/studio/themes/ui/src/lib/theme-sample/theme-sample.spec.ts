import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { ThemeSample } from './theme-sample';

describe(ThemeSample, () => {
  it('wears the theme, with buttons people can read', () => {
    const { style } = mountSample({
      'color-primary': '#111111',
      radius: '3px',
    });

    expect(style.getPropertyValue('--radius')).toBe('3px');
    expect(style.getPropertyValue('--color-on-primary')).toBe('#ffffff');
  });

  it('writes nothing into the page that is no color', () => {
    const { style } = mountSample({
      'color-primary': 'url(https://evil.example)',
    });

    expect(style.getPropertyValue('--color-primary')).toBe('');
  });

  function mountSample(theme: Record<string, string>) {
    const { nativeElement } = TestBed.createComponent(ThemeSample, {
      bindings: [inputBinding('theme', () => theme)],
    });
    TestBed.tick();
    return nativeElement as HTMLElement;
  }
});
