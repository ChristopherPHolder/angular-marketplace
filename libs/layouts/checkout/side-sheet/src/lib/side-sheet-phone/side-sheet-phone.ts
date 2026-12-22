import { NgTemplateOutlet } from '@angular/common';
import { Component, computed, input, linkedSignal } from '@angular/core';
import { Options } from '@marketplace/core/configuration/util';
import { LayoutSlots } from '@marketplace/core/layout/util';
import { SwipeArea } from '@marketplace/core/motion/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { readSideSheetOptions } from '../side-sheet-options';

/** Paying happens on a sheet that comes up from the bottom. It can be pulled up to the full height. */
@Component({
  selector: 'layout-checkout-side-sheet-phone',
  imports: [NgTemplateOutlet, SwipeArea, TextPipe],
  templateUrl: './side-sheet-phone.html',
  styleUrl: './side-sheet-phone.scss',
  host: { '[attr.data-backdrop]': 'settings().backdrop' },
})
export class SideSheetPhone {
  readonly slots = input.required<LayoutSlots>();
  readonly options = input<Options>({});

  protected readonly settings = computed(() =>
    readSideSheetOptions(this.options()),
  );
  protected readonly tall = linkedSignal(() => this.settings().tall);
}
