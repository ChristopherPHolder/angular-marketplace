import { NgTemplateOutlet } from '@angular/common';
import { Component, input } from '@angular/core';
import { LayoutSlots, Only } from '@marketplace/core/layout/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { TABLE_OPTIONS } from '../table-options';

/**
 * Rows as far as the window goes, moving in both directions inside their frame.
 * The chosen one opens in a panel below, so no column gets narrower.
 */
@Component({
  selector: 'layout-workspace-table',
  imports: [NgTemplateOutlet, Only, TextPipe],
  templateUrl: './table.html',
  styleUrl: './table.scss',
  host: { '[attr.data-density]': 'options().density' },
})
export class Table {
  readonly slots = input.required<LayoutSlots>();
  readonly options = input(TABLE_OPTIONS.standard, {
    transform: TABLE_OPTIONS.read,
  });
}
