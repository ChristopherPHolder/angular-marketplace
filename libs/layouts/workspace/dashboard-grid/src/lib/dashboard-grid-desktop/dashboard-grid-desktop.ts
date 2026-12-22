import { NgTemplateOutlet } from '@angular/common';
import { Component, computed, input } from '@angular/core';
import { Options } from '@marketplace/core/configuration/util';
import { LayoutSlots } from '@marketplace/core/layout/util';

import { TextPipe } from '@marketplace/core/localization/ui';
import { readDashboardGridOptions } from '../dashboard-grid-options';

/** The figures get the widest part of the window, with what happened lately in a column beside them. */
@Component({
  selector: 'layout-workspace-dashboard-grid-desktop',
  imports: [NgTemplateOutlet, TextPipe],
  templateUrl: './dashboard-grid-desktop.html',
  styleUrl: './dashboard-grid-desktop.scss',
})
export class DashboardGridDesktop {
  readonly slots = input.required<LayoutSlots>();
  readonly options = input<Options>({});

  protected readonly settings = computed(() =>
    readDashboardGridOptions(this.options()),
  );
}
