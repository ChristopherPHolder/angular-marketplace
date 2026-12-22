import { NgTemplateOutlet } from '@angular/common';
import { Component, computed, input, linkedSignal } from '@angular/core';
import { Options } from '@marketplace/core/configuration/util';
import { LayoutSlots } from '@marketplace/core/layout/util';

import { TextPipe } from '@marketplace/core/localization/ui';
import { readDashboardOptions } from '../dashboard-options';

/** Separate panes that fill the window. Only the page scrolls, and the panel at the end can be closed. */
@Component({
  selector: 'layout-frame-dashboard-desktop',
  imports: [NgTemplateOutlet, TextPipe],
  templateUrl: './dashboard-desktop.html',
  styleUrl: './dashboard-desktop.scss',
  host: { '[attr.data-density]': 'settings().density' },
})
export class DashboardDesktop {
  readonly slots = input.required<LayoutSlots>();
  readonly options = input<Options>({});

  protected readonly settings = computed(() =>
    readDashboardOptions(this.options()),
  );
  protected readonly asideOpen = linkedSignal(() => this.settings().asideOpen);
}
