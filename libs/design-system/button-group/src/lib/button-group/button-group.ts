import {
  booleanAttribute,
  Component,
  ElementRef,
  inject,
  input,
} from '@angular/core';

/** Buttons that belong together. Arrow keys move between them, next to Tab. */
@Component({
  selector: 'ds-button-group',
  template: `<div class="buttons"><ng-content /></div>`,
  styleUrl: './button-group.scss',
  host: {
    role: 'group',
    '[attr.aria-label]': 'label()',
    '[class.attached]': 'attached()',
    '[class.vertical]': 'vertical()',
    '[attr.data-align]': 'align()',
    '(keydown)': 'move($event)',
  },
})
export class ButtonGroup {
  readonly label = input.required<string>();
  /** Without space between them, as one shape. */
  readonly attached = input(false, { transform: booleanAttribute });
  readonly vertical = input(false, { transform: booleanAttribute });
  /** `fill` shares the width equally. */
  readonly align = input<'start' | 'end' | 'fill'>('start');

  private readonly host =
    inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;

  protected move(event: KeyboardEvent): void {
    const [back, forward] = this.vertical()
      ? ['ArrowUp', 'ArrowDown']
      : ['ArrowLeft', 'ArrowRight'];
    if (event.key !== back && event.key !== forward) return;

    const buttons = [
      ...this.host.querySelectorAll<HTMLElement>('button:enabled, a[href]'),
    ];
    const current = buttons.indexOf(event.target as HTMLElement);
    if (current < 0) return;
    event.preventDefault();
    const step = event.key === forward ? 1 : -1;
    buttons[(current + step + buttons.length) % buttons.length].focus();
  }
}
