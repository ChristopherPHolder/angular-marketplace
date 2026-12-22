import { NgTemplateOutlet } from '@angular/common';
import { Component, computed, input } from '@angular/core';
import { Options } from '@marketplace/core/configuration/util';
import { LayoutItem } from '@marketplace/core/layout/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Modal } from '../modal';
import { readPopUpOptions } from '../pop-up-options';

let instances = 0;

/** A window in the middle, with the page dimmed behind it. */
@Component({
  selector: 'layout-pop-up-desktop',
  imports: [Modal, NgTemplateOutlet, TextPipe],
  template: `
    <button
      #trigger
      type="button"
      class="trigger"
      (click)="dialog.open(trigger)"
    >
      {{ label() }}
    </button>
    <dialog
      #dialog="layoutModal"
      layoutModal
      [attr.aria-labelledby]="id"
      [class]="settings().size"
      [openAfter]="openAfter()"
    >
      <div class="window">
        <div class="top">
          <span class="title" [id]="id">{{ label() }}</span>
          <button
            type="button"
            class="close"
            [attr.aria-label]="'Close' | text"
            (click)="dialog.close()"
          >
            ×
          </button>
        </div>
        @if (dialog.wasOpened()) {
          @for (item of items(); track item.id) {
            <ng-container [ngTemplateOutlet]="item.content" />
          }
        }
      </div>
    </dialog>
  `,
  styleUrl: './pop-up-desktop.scss',
})
export class PopUpDesktop {
  readonly items = input.required<readonly LayoutItem[]>();
  readonly options = input<Options>({});

  protected readonly settings = computed(() =>
    readPopUpOptions(this.options()),
  );
  protected readonly id = `layout-pop-up-desktop-${instances++}`;
  protected readonly label = computed(
    () => this.settings().label || this.items().at(0)?.label,
  );
  protected readonly openAfter = computed(() => {
    const { opens, delay } = this.settings();
    return opens === 'by-itself' ? delay : undefined;
  });
}
