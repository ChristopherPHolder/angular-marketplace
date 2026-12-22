import { NgTemplateOutlet } from '@angular/common';
import { Component, input } from '@angular/core';
import { LayoutSlots } from '@marketplace/core/layout/util';
import { LINK_HUB_OPTIONS } from '../link-hub-options';

/**
 * One narrow column that fits a link in a profile: who it is, and where to go. On
 * a desk it is a business card, with the name on one side and the links on the
 * other.
 */
@Component({
  selector: 'layout-landing-link-hub',
  imports: [NgTemplateOutlet],
  templateUrl: './link-hub.html',
  styleUrl: './link-hub.scss',
  host: {
    '[attr.data-backdrop]': 'options().backdrop',
    '[class.extra-first]': 'options().extraFirst',
  },
})
export class LinkHub {
  readonly slots = input.required<LayoutSlots>();
  readonly options = input(LINK_HUB_OPTIONS.standard, {
    transform: LINK_HUB_OPTIONS.read,
  });
}
