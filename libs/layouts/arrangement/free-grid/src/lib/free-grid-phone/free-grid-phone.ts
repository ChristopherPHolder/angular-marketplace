import { NgTemplateOutlet } from '@angular/common';
import { Component, computed, input } from '@angular/core';
import { Options } from '@marketplace/core/configuration/util';
import { LayoutItem } from '@marketplace/core/layout/util';
import { GAP_SIZES, readFreeGridOptions } from '../free-grid-options';
import { placeItems } from '../place-items';

/** Follows the order of the grid, not its coordinates. Two small widgets in a row stay together. */
@Component({
  selector: 'layout-free-grid-phone',
  imports: [NgTemplateOutlet],
  template: `
    @for (placed of placed(); track placed.item.id) {
      <div class="block" [class.half]="placed.place.width <= 4">
        <ng-container [ngTemplateOutlet]="placed.item.content" />
      </div>
    }
  `,
  styleUrl: './free-grid-phone.scss',
  host: { '[style.--gap]': 'gap()' },
})
export class FreeGridPhone {
  readonly items = input.required<readonly LayoutItem[]>();
  readonly options = input<Options>({});

  protected readonly settings = computed(() =>
    readFreeGridOptions(this.options()),
  );
  protected readonly gap = computed(() => GAP_SIZES[this.settings().gap]);
  protected readonly placed = computed(() =>
    placeItems(this.items(), this.settings().places),
  );
}
