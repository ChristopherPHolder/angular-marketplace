import { NgTemplateOutlet } from '@angular/common';
import { Component, computed, input } from '@angular/core';
import { Options } from '@marketplace/core/configuration/util';
import { LayoutItem } from '@marketplace/core/layout/util';
import { GAP_SIZES, readMasonryOptions } from '../masonry-options';

/** One large widget to start with, then a tight wall that is easy to scroll with a thumb. */
@Component({
  selector: 'layout-masonry-phone',
  imports: [NgTemplateOutlet],
  template: `
    @if (lead(); as item) {
      <div class="lead">
        <ng-container [ngTemplateOutlet]="item.content" />
      </div>
    }
    <div class="wall">
      @for (item of wall(); track item.id) {
        <div class="brick">
          <ng-container [ngTemplateOutlet]="item.content" />
        </div>
      }
    </div>
  `,
  styleUrl: './masonry-phone.scss',
  host: {
    '[style.--gap]': 'gap()',
    '[style.--columns]': 'settings().phoneColumns',
  },
})
export class MasonryPhone {
  readonly items = input.required<readonly LayoutItem[]>();
  readonly options = input<Options>({});

  protected readonly settings = computed(() =>
    readMasonryOptions(this.options()),
  );
  protected readonly gap = computed(() => GAP_SIZES[this.settings().gap]);
  protected readonly lead = computed(() =>
    this.settings().leadOnPhone ? this.items()[0] : undefined,
  );
  protected readonly wall = computed(() =>
    this.lead() ? this.items().slice(1) : this.items(),
  );
}
