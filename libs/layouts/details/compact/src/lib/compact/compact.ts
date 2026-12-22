import { NgTemplateOutlet } from '@angular/common';
import { Component, input } from '@angular/core';
import { LayoutSlots, Only } from '@marketplace/core/layout/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { COMPACT_OPTIONS } from '../compact-options';

/**
 * For people who open fifty of these a day: a small picture, the facts and the
 * buttons in one row, like a line of a table that grew. The rest is folded.
 */
@Component({
  selector: 'layout-details-compact',
  imports: [NgTemplateOutlet, Only, TextPipe],
  templateUrl: './compact.html',
  styleUrl: './compact.scss',
  host: { '[attr.data-thumbnail]': 'options().thumbnail' },
})
export class Compact {
  readonly slots = input.required<LayoutSlots>();
  readonly options = input(COMPACT_OPTIONS.standard, {
    transform: COMPACT_OPTIONS.read,
  });
}
