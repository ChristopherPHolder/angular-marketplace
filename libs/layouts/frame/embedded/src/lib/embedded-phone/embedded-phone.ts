import { NgTemplateOutlet } from '@angular/common';
import { Component, computed, input } from '@angular/core';
import { Options } from '@marketplace/core/configuration/util';
import { LayoutSlots } from '@marketplace/core/layout/util';

import { TextPipe } from '@marketplace/core/localization/ui';
import { readEmbeddedOptions } from '../embedded-options';

/** Small enough for a corner of somebody else's site: no fixed parts and no height of its own. */
@Component({
  selector: 'layout-frame-embedded-phone',
  imports: [NgTemplateOutlet, TextPipe],
  templateUrl: './embedded-phone.html',
  styleUrl: './embedded-phone.scss',
  host: { '[attr.data-edge]': 'settings().edge' },
})
export class EmbeddedPhone {
  readonly slots = input.required<LayoutSlots>();
  readonly options = input<Options>({});

  protected readonly settings = computed(() =>
    readEmbeddedOptions(this.options()),
  );
}
