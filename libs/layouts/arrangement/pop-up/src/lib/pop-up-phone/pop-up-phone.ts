import { NgTemplateOutlet } from '@angular/common';
import { Component, computed, input } from '@angular/core';
import { Options } from '@marketplace/core/configuration/util';
import { LayoutItem } from '@marketplace/core/layout/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Modal } from '../modal';
import { readPopUpOptions } from '../pop-up-options';

let instances = 0;

/** Takes the full screen, with a bar on top that says what it is and how to get back. */
@Component({
  selector: 'layout-pop-up-phone',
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
      [openAfter]="openAfter()"
    >
      <div class="top">
        <button type="button" class="back" (click)="dialog.close()">
          <span aria-hidden="true">‹</span> {{ 'Back' | text }}
        </button>
        <span class="title" [id]="id">{{ label() }}</span>
      </div>
      <div class="content">
        @if (dialog.wasOpened()) {
          @for (item of items(); track item.id) {
            <ng-container [ngTemplateOutlet]="item.content" />
          }
        }
      </div>
    </dialog>
  `,
  styleUrl: './pop-up-phone.scss',
})
export class PopUpPhone {
  readonly items = input.required<readonly LayoutItem[]>();
  readonly options = input<Options>({});

  protected readonly settings = computed(() =>
    readPopUpOptions(this.options()),
  );
  protected readonly id = `layout-pop-up-phone-${instances++}`;
  protected readonly label = computed(
    () => this.settings().label || this.items().at(0)?.label,
  );
  protected readonly openAfter = computed(() => {
    const { opens, delay } = this.settings();
    return opens === 'by-itself' ? delay : undefined;
  });
}
