import { NgTemplateOutlet } from '@angular/common';
import { Component, computed, input } from '@angular/core';
import { Options } from '@marketplace/core/configuration/util';
import { LayoutItem } from '@marketplace/core/layout/util';
import { OVERLAP_ON_PHONE, readOverlapOptions } from '../overlap-options';

/** The first widget at the top, and the next pulled up over its lower edge like a card. */
@Component({
  selector: 'layout-overlap-phone',
  imports: [NgTemplateOutlet],
  template: `
    @for (item of items(); track item.id) {
      <div [class]="$first ? 'below' : 'on-top'">
        <ng-container [ngTemplateOutlet]="item.content" />
      </div>
    }
  `,
  styleUrl: './overlap-phone.scss',
  host: {
    '[style.--overlap.px]': 'overlap()',
    '[class.framed]': 'settings().framed',
  },
})
export class OverlapPhone {
  readonly items = input.required<readonly LayoutItem[]>();
  readonly options = input<Options>({});

  protected readonly settings = computed(() =>
    readOverlapOptions(this.options()),
  );
  protected readonly overlap = computed(
    () => OVERLAP_ON_PHONE[this.settings().overlap],
  );
}
