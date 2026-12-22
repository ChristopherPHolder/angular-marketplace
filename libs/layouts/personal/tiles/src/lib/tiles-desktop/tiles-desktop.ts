import { NgTemplateOutlet } from '@angular/common';
import { Component, computed, input } from '@angular/core';
import { Options } from '@marketplace/core/configuration/util';
import { LayoutSlots } from '@marketplace/core/layout/util';

import { TextPipe } from '@marketplace/core/localization/ui';
import { readTilesOptions } from '../tiles-options';

/** Tiles of different sizes that lock into each other. They lift when the pointer comes near. */
@Component({
  selector: 'layout-personal-tiles-desktop',
  imports: [NgTemplateOutlet, TextPipe],
  templateUrl: './tiles-desktop.html',
  styleUrl: './tiles-desktop.scss',
  host: {
    '[attr.data-size]': 'settings().size',
    '[class.main-first]': 'settings().mainFirst',
  },
})
export class TilesDesktop {
  readonly slots = input.required<LayoutSlots>();
  readonly options = input<Options>({});

  protected readonly settings = computed(() =>
    readTilesOptions(this.options()),
  );
}
