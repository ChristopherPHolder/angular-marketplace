import {
  Component,
  DOCUMENT,
  ElementRef,
  afterRenderEffect,
  inject,
  input,
  model,
  viewChild,
} from '@angular/core';
import { UniqueIds } from '@marketplace/toolkit/ids';
import { placePanel } from '../place-panel';

/**
 * Shows a little more next to a button, without covering the page.
 * Put a `<button dsPopoverTrigger>` inside. Everything else goes in the panel.
 */
@Component({
  selector: 'ds-popover',
  template: `
    <ng-content select="[dsPopoverTrigger]" />
    <div
      #panel
      class="panel"
      role="dialog"
      tabindex="-1"
      [id]="panelId"
      [hidden]="!open()"
      [attr.aria-label]="label()"
    >
      <ng-content />
    </div>
  `,
  styleUrl: './popover.scss',
  host: {
    '(keydown.escape)': 'closeOnEscape($event)',
    '(focusout)': 'closeWhenFocusLeaves($event)',
    '(document:pointerdown)': 'closeWhenOutside($event)',
  },
})
export class Popover {
  readonly open = model(false);
  /** What the panel is about, for screen readers. */
  readonly label = input.required<string>();
  /** Where it goes if there is room. */
  readonly side = input<'below' | 'above'>('below');
  /** Not `align`: browsers still give that attribute a meaning of its own. */
  readonly alignment = input<'start' | 'center' | 'end'>('start');

  /** @internal */
  readonly panelId = inject(UniqueIds).next('ds-popover');

  private readonly panel = viewChild.required<ElementRef<HTMLElement>>('panel');
  private readonly element =
    inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  private readonly document = inject(DOCUMENT);

  constructor() {
    afterRenderEffect({
      mixedReadWrite: (onCleanup) => {
        if (!this.open()) return;
        const panel = this.panel().nativeElement;
        const previous = this.document.activeElement as HTMLElement | null;
        const listening = new AbortController();

        // The top layer, above everything, wherever the browser has one.
        if ('showPopover' in panel) {
          panel.popover = 'manual';
          panel.showPopover();
        }
        this.place();
        if (!panel.contains(previous)) panel.focus({ preventScroll: true });

        const window = this.document.defaultView;
        const options = { signal: listening.signal, passive: true };
        window?.addEventListener('resize', () => this.place(), options);
        // Capturing also hears the scrolling of anything inside the page.
        window?.addEventListener('scroll', () => this.place(), {
          ...options,
          capture: true,
        });

        onCleanup(() => {
          listening.abort();
          const hadFocus =
            panel.contains(this.document.activeElement) ||
            this.document.activeElement === this.document.body;
          if (panel.isConnected) panel.hidePopover?.();
          if (hadFocus) previous?.focus({ preventScroll: true });
        });
      },
    });
  }

  protected closeOnEscape(event: Event): void {
    if (!this.open()) return;
    // A dialog around it stays open.
    event.preventDefault();
    event.stopPropagation();
    this.open.set(false);
  }

  protected closeWhenOutside(event: Event): void {
    if (this.open() && !this.element.contains(event.target as Node)) {
      this.open.set(false);
    }
  }

  protected closeWhenFocusLeaves({ relatedTarget }: FocusEvent): void {
    // Without a target the focus goes nowhere, such as when the window loses it.
    if (relatedTarget && !this.element.contains(relatedTarget as Node)) {
      this.open.set(false);
    }
  }

  private place(): void {
    const panel = this.panel().nativeElement;
    const trigger = this.element.querySelector('[dsPopoverTrigger]');
    const window = this.document.defaultView;
    if (!trigger || !window) return;
    panel.style.maxBlockSize = '';
    const { left, top, maxHeight } = placePanel(
      trigger.getBoundingClientRect(),
      { width: panel.offsetWidth, height: panel.offsetHeight },
      {
        width: this.document.documentElement.clientWidth,
        height: window.innerHeight,
      },
      {
        side: this.side(),
        align: this.alignment(),
        isRightToLeft: window.getComputedStyle(trigger).direction === 'rtl',
      },
    );
    const { left: from, top: over, width } = trigger.getBoundingClientRect();
    const corner = `${from + width / 2 - left}px ${over > top ? '100%' : '0'}`;
    panel.style.setProperty('--opens-from', corner);
    panel.style.left = `${left}px`;
    panel.style.top = `${top}px`;
    panel.style.maxBlockSize = `${maxHeight}px`;
  }
}
