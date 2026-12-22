import {
  ComponentRef,
  DOCUMENT,
  DestroyRef,
  Directive,
  ElementRef,
  ViewContainerRef,
  inject,
  input,
  inputBinding,
  numberAttribute,
  outputBinding,
} from '@angular/core';
import { Tooltip, TooltipPlacement } from '../tooltip/tooltip';

/** Long enough to move the pointer from the button onto the tooltip. */
const LEAVE_DELAY = 150;

/**
 * Describes a button or link when someone points at it or reaches it with the keyboard.
 * Never the only place for something important: a finger can't point.
 */
@Directive({
  selector: '[dsTooltip]',
  host: {
    '(pointerenter)': 'onPointerEnter($event)',
    '(pointerleave)': 'hideLater()',
    '(focus)': 'onFocus()',
    '(blur)': 'hide()',
    '(click)': 'hide()',
  },
})
export class TooltipTrigger {
  /** Without text there is no tooltip. */
  readonly text = input('', { alias: 'dsTooltip' });
  readonly placement = input<TooltipPlacement>('top', {
    alias: 'dsTooltipPlacement',
  });
  /** Milliseconds of pointing before it shows. */
  readonly delay = input(400, {
    alias: 'dsTooltipDelay',
    transform: numberAttribute,
  });

  private readonly element: HTMLElement = inject(ElementRef).nativeElement;
  private readonly container = inject(ViewContainerRef);
  private readonly document = inject(DOCUMENT);

  private tooltip: ComponentRef<Tooltip> | undefined;
  private timer: ReturnType<typeof setTimeout> | undefined;
  private describedBy: string | null = null;

  private readonly onEscape = (event: KeyboardEvent): void => {
    if (event.key === 'Escape') this.hide();
  };
  private readonly onScroll = (): void => this.hide();

  constructor() {
    inject(DestroyRef).onDestroy(() => this.hide());
  }

  protected onPointerEnter(event: PointerEvent): void {
    if (event.pointerType === 'touch') return;
    this.wait(() => this.show(), this.tooltip ? 0 : this.delay());
  }

  protected onFocus(): void {
    // Clicking focuses too, but then the person already knows what it does.
    if (this.element.matches(':focus-visible')) this.show();
  }

  protected hideLater(): void {
    this.wait(() => this.hide(), LEAVE_DELAY);
  }

  protected hide(): void {
    clearTimeout(this.timer);
    if (!this.tooltip) return;
    this.document.removeEventListener('keydown', this.onEscape);
    this.document.removeEventListener('scroll', this.onScroll, true);
    if (this.describedBy === null) {
      this.element.removeAttribute('aria-describedby');
    } else {
      this.element.setAttribute('aria-describedby', this.describedBy);
    }
    this.tooltip.destroy();
    this.tooltip = undefined;
  }

  private show(): void {
    clearTimeout(this.timer);
    if (this.tooltip || !this.text()) return;
    this.tooltip = this.container.createComponent(Tooltip, {
      bindings: [
        inputBinding('text', this.text),
        outputBinding('entered', () => clearTimeout(this.timer)),
        outputBinding('left', () => this.hideLater()),
      ],
    });
    // Its size has to be known to place it.
    this.tooltip.changeDetectorRef.detectChanges();
    this.tooltip.instance.show(this.element, this.placement());

    this.describedBy = this.element.getAttribute('aria-describedby');
    const ids = [this.describedBy, this.tooltip.instance.id].filter(Boolean);
    this.element.setAttribute('aria-describedby', ids.join(' '));
    this.document.addEventListener('keydown', this.onEscape);
    this.document.addEventListener('scroll', this.onScroll, true);
  }

  private wait(then: () => void, milliseconds: number): void {
    clearTimeout(this.timer);
    this.timer = setTimeout(then, milliseconds);
  }
}
