import { NgTemplateOutlet } from '@angular/common';
import { Component, computed, input } from '@angular/core';
import { Options } from '@marketplace/core/configuration/util';
import { LayoutSlots } from '@marketplace/core/layout/util';

import { readLinkHubOptions } from '../link-hub-options';

/** One narrow column that fits a link in a profile: who it is, and where to go. */
@Component({
  selector: 'layout-landing-link-hub-phone',
  imports: [NgTemplateOutlet],
  templateUrl: './link-hub-phone.html',
  styleUrl: './link-hub-phone.scss',
  host: { '[attr.data-backdrop]': 'settings().backdrop' },
})
export class LinkHubPhone {
  readonly slots = input.required<LayoutSlots>();
  readonly options = input<Options>({});

  protected readonly settings = computed(() =>
    readLinkHubOptions(this.options()),
  );
}
