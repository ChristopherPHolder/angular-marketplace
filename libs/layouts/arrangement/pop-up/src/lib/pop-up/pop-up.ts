import { NgTemplateOutlet } from '@angular/common';
import { Component, computed, input, signal } from '@angular/core';
import { LayoutItem } from '@marketplace/core/layout/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Modal } from '@marketplace/design-system/dialog';
import { OpenAfter } from '../open-after';
import {
  POP_UP_DEFAULTS,
  POP_UP_WIDTHS,
  readPopUpOptions,
} from '../pop-up-options';

/**
 * A window in the middle, with the page dimmed behind it. On a phone it fills the
 * screen. Its widgets are always in the page, also for search engines.
 */
@Component({
  selector: 'layout-pop-up',
  imports: [Modal, NgTemplateOutlet, OpenAfter, TextPipe],
  template: `
    <button
      type="button"
      class="trigger"
      [layoutOpenAfter]="openAfter()"
      (timeToOpen)="open()"
      (click)="open()"
    >
      {{ label() }}
    </button>
    <dialog
      [dsModal]="isOpen()"
      [style.--width.px]="widths[options().size]"
      [attr.aria-label]="label()"
      (dismissed)="isOpen.set(false)"
    >
      <div class="top">
        <span class="title">{{ label() }}</span>
        <button
          type="button"
          class="close"
          [attr.aria-label]="'Close' | text"
          (click)="isOpen.set(false)"
        >
          ×
        </button>
      </div>
      <div class="content">
        @for (item of items(); track item.id) {
          <ng-container [ngTemplateOutlet]="item.content" />
        }
      </div>
    </dialog>
  `,
  styleUrl: './pop-up.scss',
})
export class PopUp {
  readonly items = input.required<readonly LayoutItem[]>();
  readonly options = input(POP_UP_DEFAULTS, { transform: readPopUpOptions });

  protected readonly widths = POP_UP_WIDTHS;
  protected readonly isOpen = signal(false);
  private readonly wasOpened = signal(false);
  protected readonly label = computed(
    () => this.options().label || this.items()[0]?.label,
  );
  /** Not again after someone has seen it. */
  protected readonly openAfter = computed(() => {
    const { opens, delay } = this.options();
    return opens === 'by-itself' && !this.wasOpened() ? delay : undefined;
  });

  protected open(): void {
    this.isOpen.set(true);
    this.wasOpened.set(true);
  }
}
