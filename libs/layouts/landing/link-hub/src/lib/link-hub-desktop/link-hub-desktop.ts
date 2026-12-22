import { NgTemplateOutlet } from '@angular/common';
import { Component, computed, input } from '@angular/core';
import { Options } from '@marketplace/core/configuration/util';
import { LayoutSlots } from '@marketplace/core/layout/util';

import { readLinkHubOptions } from '../link-hub-options';

/** A business card on a desk: the name stays on one side, the links are on the other. */
@Component({
  selector: 'layout-landing-link-hub-desktop',
  imports: [NgTemplateOutlet],
  templateUrl: './link-hub-desktop.html',
  styleUrl: './link-hub-desktop.scss',
  host: { '[attr.data-backdrop]': 'settings().backdrop' },
})
export class LinkHubDesktop {
  readonly slots = input.required<LayoutSlots>();
  readonly options = input<Options>({});

  protected readonly settings = computed(() =>
    readLinkHubOptions(this.options()),
  );
}
