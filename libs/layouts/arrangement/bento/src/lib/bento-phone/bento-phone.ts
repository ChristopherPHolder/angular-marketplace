import { NgTemplateOutlet } from '@angular/common';
import { Component, computed, input } from '@angular/core';
import { Options } from '@marketplace/core/configuration/util';
import { LayoutItem } from '@marketplace/core/layout/util';
import { GAP_SIZES, readBentoOptions } from '../bento-options';

/** One tall tile that catches the eye, then the others in one column. */
@Component({
  selector: 'layout-bento-phone',
  imports: [NgTemplateOutlet],
  template: `
    @for (item of items(); track item.id) {
      <div class="tile" [class.lead]="$first">
        <ng-container [ngTemplateOutlet]="item.content" />
      </div>
    }
  `,
  styleUrl: './bento-phone.scss',
  host: {
    '[style.--gap]': 'gap()',
    '[style.--row-height.px]': 'settings().rowHeight',
    '[class.framed]': 'settings().framed',
  },
})
export class BentoPhone {
  readonly items = input.required<readonly LayoutItem[]>();
  readonly options = input<Options>({});

  protected readonly settings = computed(() =>
    readBentoOptions(this.options()),
  );
  protected readonly gap = computed(() => GAP_SIZES[this.settings().gap]);
}
