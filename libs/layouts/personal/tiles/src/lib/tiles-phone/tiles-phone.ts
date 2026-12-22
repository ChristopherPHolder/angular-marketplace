import { NgTemplateOutlet } from '@angular/common';
import { Component, computed, input } from '@angular/core';
import { Options } from '@marketplace/core/configuration/util';
import { LayoutSlots } from '@marketplace/core/layout/util';

import { TextPipe } from '@marketplace/core/localization/ui';
import { readTilesOptions } from '../tiles-options';

/** A home screen: a greeting, large tiles for where to go, then the page. */
@Component({
  selector: 'layout-personal-tiles-phone',
  imports: [NgTemplateOutlet, TextPipe],
  templateUrl: './tiles-phone.html',
  styleUrl: './tiles-phone.scss',
  host: { '[attr.data-size]': 'settings().size' },
})
export class TilesPhone {
  readonly slots = input.required<LayoutSlots>();
  readonly options = input<Options>({});

  protected readonly settings = computed(() =>
    readTilesOptions(this.options()),
  );
}
