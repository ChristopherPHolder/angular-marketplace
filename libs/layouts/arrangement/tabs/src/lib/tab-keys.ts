import {
  Directive,
  ElementRef,
  booleanAttribute,
  inject,
  input,
} from '@angular/core';

/**
 * Arrow keys, Home and End for a row of tabs, as the WAI-ARIA tabs pattern describes.
 * It only moves the focus. What a focused tab does is up to the tab.
 */
@Directive({
  selector: '[layoutTabKeys]',
  host: {
    role: 'tablist',
    '[attr.aria-orientation]': "vertical() ? 'vertical' : 'horizontal'",
    '(keydown)': 'move($event)',
  },
})
export class TabKeys {
  readonly vertical = input(false, { transform: booleanAttribute });

  private readonly list: HTMLElement = inject(ElementRef).nativeElement;

  protected move(event: KeyboardEvent): void {
    const tabs = [...this.list.querySelectorAll<HTMLElement>('[role=tab]')];
    const current = tabs.findIndex((tab) => tab === event.target);
    const next = this.next(event.key, current, tabs.length - 1);
    if (current < 0 || next === undefined) return;
    event.preventDefault();
    tabs[next].focus();
  }

  private next(key: string, current: number, last: number): number | undefined {
    if (key === 'Home') return 0;
    if (key === 'End') return last;
    if (key === (this.vertical() ? 'ArrowDown' : 'ArrowRight'))
      return current === last ? 0 : current + 1;
    if (key === (this.vertical() ? 'ArrowUp' : 'ArrowLeft'))
      return current === 0 ? last : current - 1;
    return undefined;
  }
}
