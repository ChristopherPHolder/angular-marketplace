import { NgTemplateOutlet } from '@angular/common';
import { Component, computed, input } from '@angular/core';
import { Options } from '@marketplace/core/configuration/util';
import { LayoutSlots } from '@marketplace/core/layout/util';

import { TextPipe } from '@marketplace/core/localization/ui';
import { readHeaderAndFooterOptions } from '../header-and-footer-options';

/** The classic shop: everything in one centered measure, with the menu in the header or in a row of its own. */
@Component({
  selector: 'layout-frame-header-and-footer-desktop',
  imports: [NgTemplateOutlet, TextPipe],
  templateUrl: './header-and-footer-desktop.html',
  styleUrl: './header-and-footer-desktop.scss',
  host: { '[attr.data-width]': 'settings().width' },
})
export class HeaderAndFooterDesktop {
  readonly slots = input.required<LayoutSlots>();
  readonly options = input<Options>({});

  protected readonly settings = computed(() =>
    readHeaderAndFooterOptions(this.options()),
  );
}
