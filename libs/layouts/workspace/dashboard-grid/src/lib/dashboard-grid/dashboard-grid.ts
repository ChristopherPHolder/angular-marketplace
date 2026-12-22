import { NgTemplateOutlet } from '@angular/common';
import { Component, input } from '@angular/core';
import { LayoutSlots } from '@marketplace/core/layout/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { DASHBOARD_GRID_OPTIONS } from '../dashboard-grid-options';

/**
 * The figures get the widest part of the window, with what happened lately in a
 * column beside them. On a phone they are cards below each other.
 */
@Component({
  selector: 'layout-workspace-dashboard-grid',
  imports: [NgTemplateOutlet, TextPipe],
  templateUrl: './dashboard-grid.html',
  styleUrl: './dashboard-grid.scss',
  host: {
    '[attr.data-detail]': 'options().detail',
    '[class.detail-first]': 'options().detailFirst',
  },
})
export class DashboardGrid {
  readonly slots = input.required<LayoutSlots>();
  readonly options = input(DASHBOARD_GRID_OPTIONS.standard, {
    transform: DASHBOARD_GRID_OPTIONS.read,
  });
}
