import { NgTemplateOutlet } from '@angular/common';
import { Component, computed, input } from '@angular/core';
import { Options } from '@marketplace/core/configuration/util';
import { LayoutItem } from '@marketplace/core/layout/util';
import { GAP_SIZES, readStackOptions } from '../stack-options';

/** Widgets below each other, over the full width or in a column that reads well. */
@Component({
  selector: 'layout-stack-desktop',
  imports: [NgTemplateOutlet],
  template: `
    @for (item of items(); track item.id) {
      <div class="item">
        <ng-container [ngTemplateOutlet]="item.content" />
      </div>
    }
  `,
  styleUrl: './stack-desktop.scss',
  host: {
    '[style.--gap]': 'gap()',
    '[class.dividers]': 'settings().dividers',
    '[class.reading]': "settings().width === 'reading'",
  },
})
export class StackDesktop {
  readonly items = input.required<readonly LayoutItem[]>();
  readonly options = input<Options>({});

  protected readonly settings = computed(() =>
    readStackOptions(this.options()),
  );
  protected readonly gap = computed(() => GAP_SIZES[this.settings().gap]);
}
