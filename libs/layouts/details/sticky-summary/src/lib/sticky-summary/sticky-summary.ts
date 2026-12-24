import { NgTemplateOutlet } from '@angular/common';
import { Component, input } from '@angular/core';
import { LayoutSlots, Only } from '@marketplace/core/layout/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { STICKY_SUMMARY_OPTIONS } from '../sticky-summary-options';

/**
 * Read as long as you like: summary and buttons travel along in a card of their
 * own. On a phone name and price stick to the top, the buttons to the bottom.
 */
@Component({
  selector: 'layout-details-sticky-summary',
  imports: [NgTemplateOutlet, Only, TextPipe],
  templateUrl: './sticky-summary.html',
  styleUrl: './sticky-summary.scss',
  host: {
    '[attr.data-side]': 'options().side',
    '[attr.data-card]': 'options().card',
    '[attr.data-aside]': 'options().aside',
  },
})
export class StickySummary {
  readonly slots = input.required<LayoutSlots>();
  readonly options = input(STICKY_SUMMARY_OPTIONS.standard, {
    transform: STICKY_SUMMARY_OPTIONS.read,
  });
}
