import {
  Directive,
  ElementRef,
  booleanAttribute,
  inject,
  input,
} from '@angular/core';

/**
 * Arrow keys, Home and End for a row or column of tabs, as the WAI-ARIA tabs
 * pattern describes. Goes on the element around them, for tabs that `ds-tabs`
 * can't draw. It only moves the focus: what a focused tab does is up to the tab.
 */
@Directive({
  selector: '[dsTabKeys]',
  host: { role: 'tablist', '(keydown)': 'move($event)' },
})
export class TabKeys {
  /** A column can become a row in a narrow place, so there all four arrows work. */
  readonly vertical = input(false, { transform: booleanAttribute });

  private readonly list =
    inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;

  protected move(event: KeyboardEvent): void {
    const tabs = [
      ...this.list.querySelectorAll<HTMLElement>('[role=tab]:enabled'),
    ].filter((tab) => getComputedStyle(tab).display !== 'none');
    const current = tabs.findIndex((tab) => tab === event.target);
    const next = this.next(event.key, current, tabs.length);
    if (current < 0 || next === undefined) return;
    event.preventDefault();
    tabs[next].focus();
  }

  private next(key: string, current: number, count: number) {
    const [left, right] = this.list.matches(':dir(rtl)') ? [1, -1] : [-1, 1];
    const steps: Readonly<Record<string, number>> = {
      Home: -current,
      End: -current - 1,
      ArrowLeft: left,
      ArrowRight: right,
      ...(this.vertical() && { ArrowDown: 1, ArrowUp: -1 }),
    };
    const step = steps[key];
    return step === undefined ? step : (current + step + count) % count;
  }
}
