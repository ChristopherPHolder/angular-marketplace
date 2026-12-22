import {
  Component,
  ElementRef,
  afterRenderEffect,
  inject,
  input,
  model,
  viewChild,
} from '@angular/core';
import { UniqueIds } from '@marketplace/toolkit/ids';
import { Icon } from '@marketplace/design-system/icon';
import { Menu } from '@marketplace/design-system/menu';

/**
 * A button with a menu that comes up next to it. Put `dsMenuItem` inside. The
 * slot `trigger` replaces what the button shows, such as with an icon or avatar.
 */
@Component({
  selector: 'ds-dropdown',
  imports: [Icon, Menu],
  templateUrl: './dropdown.html',
  styleUrl: './dropdown.scss',
  host: {
    '(document:pointerdown)': 'pressOutside($event)',
    '(focusout)': 'leave($event)',
  },
})
export class Dropdown {
  /** Names the button and the menu. */
  readonly label = input.required<string>();
  readonly open = model(false);
  /** The side of the button the menu lines up with. */
  readonly align = input<'start' | 'end'>('start');
  readonly disabled = input(false);

  protected readonly menuId = inject(UniqueIds).next('ds-dropdown');
  private readonly host =
    inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  private readonly trigger =
    viewChild.required<ElementRef<HTMLButtonElement>>('trigger');
  private readonly panel = viewChild<ElementRef<HTMLElement>>('panel');
  private readonly menu = viewChild(Menu);
  private startAtEnd = false;

  constructor() {
    afterRenderEffect(() => {
      const panel = this.panel()?.nativeElement;
      if (!panel) return;
      // Above everything, where the browser can do that.
      if (typeof panel.showPopover === 'function') {
        panel.popover = 'manual';
        panel.showPopover();
      }
      if (this.startAtEnd) this.menu()?.focusLast();
      else this.menu()?.focusFirst();
    });
  }

  protected toggle(): void {
    this.startAtEnd = false;
    this.open.set(!this.open());
  }

  protected openWithKey(event: Event, atEnd: boolean): void {
    event.preventDefault();
    this.startAtEnd = atEnd;
    this.open.set(true);
  }

  protected close(): void {
    this.trigger().nativeElement.focus();
    this.open.set(false);
  }

  protected pressOutside(event: Event): void {
    if (this.open() && !this.isInside(event.target)) this.open.set(false);
  }

  /** Without a new place, the window lost the focus and the menu can stay. */
  protected leave(event: FocusEvent): void {
    if (event.relatedTarget && !this.isInside(event.relatedTarget)) {
      this.open.set(false);
    }
  }

  private isInside(target: EventTarget | null): boolean {
    return this.host.contains(target as Node | null);
  }
}
