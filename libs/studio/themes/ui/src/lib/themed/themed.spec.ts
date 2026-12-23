import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Themed } from './themed';

describe(Themed, () => {
  it('only hands on what is safe in a style', () => {
    @Component({
      selector: 'studio-themed-test',
      imports: [Themed],
      template: `<div [studioThemed]="theme"></div>`,
    })
    class Page {
      protected readonly theme = {
        'color-text': '#123456',
        radius: '4px; background: url(//evil.example)',
      };
    }
    const { nativeElement } = TestBed.createComponent(Page);
    TestBed.tick();

    const { style } = nativeElement.querySelector('div');
    expect(style.getPropertyValue('--color-text')).toBe('#123456');
    expect(style.getPropertyValue('--radius')).toBe('');
  });
});
