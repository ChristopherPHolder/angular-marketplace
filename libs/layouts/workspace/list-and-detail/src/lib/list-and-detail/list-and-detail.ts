import { NgTemplateOutlet } from '@angular/common';
import {
  afterNextRender,
  Component,
  ElementRef,
  inject,
  Injector,
  input,
  linkedSignal,
  signal,
  viewChild,
} from '@angular/core';
import { LayoutSlots, Only } from '@marketplace/core/layout/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Button } from '@marketplace/design-system/button';
import { Icon } from '@marketplace/design-system/icon';
import { LIST_AND_DETAIL_OPTIONS } from '../list-and-detail-options';

/**
 * Three panes next to each other, each scrolling by itself. On a phone first the
 * list, then what was chosen from it, with a way back. Like a mail app.
 */
@Component({
  selector: 'layout-workspace-list-and-detail',
  imports: [Button, Icon, NgTemplateOutlet, Only, TextPipe],
  templateUrl: './list-and-detail.html',
  styleUrl: './list-and-detail.scss',
  host: {
    '(click)': 'follow($event)',
    '[attr.data-list-width]': 'options().listWidth',
    '[class.reading]': 'reading()',
    '[class.menu-closed]': '!menuOpen()',
  },
})
export class ListAndDetail {
  readonly slots = input.required<LayoutSlots>();
  readonly options = input(LIST_AND_DETAIL_OPTIONS.standard, {
    transform: LIST_AND_DETAIL_OPTIONS.read,
  });

  protected readonly reading = signal(false);
  protected readonly menuOpen = linkedSignal(() => this.options().showMenu);
  private readonly back = viewChild('back', { read: ElementRef<HTMLElement> });
  private readonly detail = viewChild<ElementRef<HTMLElement>>('detail');
  private readonly injector = inject(Injector);

  /** Choosing something in the list, whatever draws it, opens the detail. */
  protected follow({ target }: Event): void {
    if (!(target instanceof Element) || !target.closest('.list :is(a, button)'))
      return;
    const detail = this.detail()?.nativeElement;
    // A market may show the detail on large screens only.
    if (!detail || getComputedStyle(detail).display === 'none') return;
    this.reading.set(true);
    // On a phone the list is gone now, so the focus moves along. A large screen
    // doesn't show the button, and then this does nothing.
    afterNextRender(() => this.back()?.nativeElement.focus(), {
      injector: this.injector,
    });
  }
}
