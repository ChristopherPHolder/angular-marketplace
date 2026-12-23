import {
  Directive,
  ElementRef,
  booleanAttribute,
  inject,
  input,
} from '@angular/core';

export interface Shortcut {
  /** As the browser calls it: `a`, `?`, `ArrowDown`. Capital or not is the same. */
  readonly key: string;
  /** What it does, for the list of all of them. */
  readonly label: string;
  readonly run: () => void;
}

/** Whoever has a mouse has a keyboard. The list of keys is only shown to them. */
const AT_A_DESK = '(hover: hover) and (pointer: fine)';
const WRITING = 'input, textarea, select, [contenteditable], [role="textbox"]';
/** Checkboxes and buttons don't need letters. */
const NOT_WRITING =
  'input:is([type="checkbox"], [type="radio"], [type="button"], [type="range"])';

/**
 * Single keys for people who do the same all day: `[dsShortcuts]="shortcuts()"`.
 * They work anywhere on the page, but never while somebody writes, or while a
 * dialog without them is open. Always offer a way to switch them off: speech
 * input presses letters by accident. On phones and tablets they do nothing, so
 * whatever they do needs a button there.
 */
@Directive({
  selector: '[dsShortcuts]',
  host: { '(document:keydown)': 'press($event)' },
})
export class Shortcuts {
  readonly shortcuts = input.required<readonly Shortcut[]>({
    alias: 'dsShortcuts',
  });
  readonly off = input(false, {
    alias: 'dsShortcutsOff',
    transform: booleanAttribute,
  });

  private readonly host =
    inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;

  protected press(event: KeyboardEvent): void {
    const { key, altKey, ctrlKey, metaKey, defaultPrevented } = event;
    // Those belong to the browser and the system.
    if (this.off() || defaultPrevented || altKey || ctrlKey || metaKey) return;
    if (!this.isAtDesk() || isWriting(event.target) || this.isCovered()) return;
    const shortcut = this.shortcuts().find(
      (one) => one.key.toLowerCase() === key.toLowerCase(),
    );
    if (!shortcut) return;
    event.preventDefault();
    shortcut.run();
  }

  private isAtDesk(): boolean {
    const { defaultView } = this.host.ownerDocument;
    return defaultView?.matchMedia?.(AT_A_DESK).matches ?? true;
  }

  private isCovered(): boolean {
    const dialog = this.host.ownerDocument.querySelector('dialog[open]');
    return Boolean(dialog && !dialog.contains(this.host));
  }
}

function isWriting(target: EventTarget | null): boolean {
  return (
    target instanceof Element &&
    Boolean(target.closest(WRITING)) &&
    !target.matches(NOT_WRITING)
  );
}
