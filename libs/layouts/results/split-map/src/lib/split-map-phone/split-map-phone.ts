import { NgTemplateOutlet } from '@angular/common';
import { Component, computed, input, linkedSignal } from '@angular/core';
import { Options } from '@marketplace/core/configuration/util';
import { LayoutSlots } from '@marketplace/core/layout/util';
import { SwipeArea } from '@marketplace/core/motion/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { readSplitMapOptions } from '../split-map-options';

/** Two of these on one page, such as in the studio, need ids of their own. */
let count = 0;

/** The map is the page. The list is a sheet over it that can be pulled up or pushed away. */
@Component({
  selector: 'layout-results-split-map-phone',
  imports: [NgTemplateOutlet, SwipeArea, TextPipe],
  templateUrl: './split-map-phone.html',
  styleUrl: './split-map-phone.scss',
  host: { '[attr.data-sheet]': "slots()['map'] ? sheet() : 'full'" },
})
export class SplitMapPhone {
  readonly slots = input.required<LayoutSlots>();
  readonly options = input<Options>({});

  protected readonly settings = computed(() =>
    readSplitMapOptions(this.options()),
  );
  protected readonly sheet = linkedSignal(() => this.settings().sheet);
  protected readonly filtersId = `layout-filters-${count++}`;

  protected pull(up: boolean): void {
    const next = {
      peek: ['peek', 'half'],
      half: ['peek', 'full'],
      full: ['half', 'full'],
    } as const;
    this.sheet.update((sheet) => next[sheet][up ? 1 : 0]);
  }
}
