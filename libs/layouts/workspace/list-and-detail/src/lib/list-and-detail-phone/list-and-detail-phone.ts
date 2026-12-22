import { NgTemplateOutlet } from '@angular/common';
import {
  afterNextRender,
  Component,
  ElementRef,
  inject,
  Injector,
  input,
  signal,
  viewChild,
} from '@angular/core';
import { Options } from '@marketplace/core/configuration/util';
import { LayoutSlots } from '@marketplace/core/layout/util';

import { TextPipe } from '@marketplace/core/localization/ui';

/** First the list, then what was chosen from it, with a way back. Like a mail app. */
@Component({
  selector: 'layout-workspace-list-and-detail-phone',
  imports: [NgTemplateOutlet, TextPipe],
  templateUrl: './list-and-detail-phone.html',
  styleUrl: './list-and-detail-phone.scss',
  host: { '(click)': 'follow($event)' },
})
export class ListAndDetailPhone {
  readonly slots = input.required<LayoutSlots>();
  readonly options = input<Options>({});

  protected readonly view = signal<'list' | 'detail'>('list');
  private readonly back = viewChild<ElementRef<HTMLElement>>('back');
  private readonly injector = inject(Injector);

  /** Choosing something in the list, whatever draws it, opens the detail. */
  protected follow(event: Event): void {
    const isChoice =
      event.target instanceof Element &&
      event.target.closest('.list :is(a, button)');
    if (!isChoice || !this.slots()['detail']) return;
    this.view.set('detail');
    // What had the focus is gone now, so it moves along.
    afterNextRender(() => this.back()?.nativeElement.focus(), {
      injector: this.injector,
    });
  }
}
