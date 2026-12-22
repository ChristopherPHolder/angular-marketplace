import {
  afterRenderEffect,
  Component,
  ElementRef,
  inject,
  input,
  model,
  output,
  viewChild,
} from '@angular/core';

/** A field with a button that opens a panel under it. Holds a calendar here. */
@Component({
  selector: 'ds-picker-popup',
  templateUrl: './picker-popup.html',
  styleUrl: './picker-popup.scss',
  host: {
    '(keydown.escape)': 'escape($event)',
    '(focusout)': 'leave($event)',
    '(document:pointerdown)': 'pressOutside($event)',
  },
})
export class PickerPopup {
  readonly open = model(false);
  /** Names the button and the panel. */
  readonly openLabel = input.required<string>();
  readonly disabled = input(false);
  readonly invalid = input(false);
  /** Focus went somewhere else on the page. */
  readonly left = output<void>();

  private readonly host =
    inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  private readonly trigger =
    viewChild.required<ElementRef<HTMLButtonElement>>('trigger');
  private readonly panel = viewChild<ElementRef<HTMLElement>>('panel');

  constructor() {
    afterRenderEffect(() => {
      const panel = this.panel()?.nativeElement;
      if (!panel) return;
      // Above everything else, where nothing cuts it off.
      if (typeof panel.showPopover === 'function') {
        panel.popover = 'manual';
        panel.showPopover();
      }
      (panel.querySelector<HTMLElement>('[tabindex="0"]') ?? panel).focus();
    });
  }

  /** Brings focus back to the button that opened the panel. */
  close(): void {
    this.trigger().nativeElement.focus();
    this.open.set(false);
  }

  protected escape(event: Event): void {
    if (!this.open()) return;
    // So a dialog around it stays open.
    event.preventDefault();
    this.close();
  }

  protected leave(event: FocusEvent): void {
    const to = event.relatedTarget as Node | null;
    if (this.host.contains(to)) return;
    if (to) this.open.set(false);
    if (!this.open()) this.left.emit();
  }

  protected pressOutside(event: Event): void {
    if (!this.open() || this.host.contains(event.target as Node)) return;
    this.open.set(false);
    this.left.emit();
  }
}
