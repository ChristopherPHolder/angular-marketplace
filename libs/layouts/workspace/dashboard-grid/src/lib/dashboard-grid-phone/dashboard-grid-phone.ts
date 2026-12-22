import { NgTemplateOutlet } from '@angular/common';
import { Component, computed, input } from '@angular/core';
import { Options } from '@marketplace/core/configuration/util';
import { LayoutSlots } from '@marketplace/core/layout/util';

import { TextPipe } from '@marketplace/core/localization/ui';
import { readDashboardGridOptions } from '../dashboard-grid-options';

/** Figures one below the other, in cards that reach the edges. The menu is a strip on top. */
@Component({
  selector: 'layout-workspace-dashboard-grid-phone',
  imports: [NgTemplateOutlet, TextPipe],
  templateUrl: './dashboard-grid-phone.html',
  styleUrl: './dashboard-grid-phone.scss',
})
export class DashboardGridPhone {
  readonly slots = input.required<LayoutSlots>();
  readonly options = input<Options>({});

  protected readonly settings = computed(() =>
    readDashboardGridOptions(this.options()),
  );
}
