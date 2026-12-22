import { NgTemplateOutlet } from '@angular/common';
import { Component, computed, input } from '@angular/core';
import { Options } from '@marketplace/core/configuration/util';
import { LayoutSlots } from '@marketplace/core/layout/util';

import { TextPipe } from '@marketplace/core/localization/ui';
import { readDashboardOptions } from '../dashboard-options';

/** A work app in the pocket: the menu is a strip to swipe through, the panel folds. */
@Component({
  selector: 'layout-frame-dashboard-phone',
  imports: [NgTemplateOutlet, TextPipe],
  templateUrl: './dashboard-phone.html',
  styleUrl: './dashboard-phone.scss',
  host: { '[attr.data-density]': 'settings().density' },
})
export class DashboardPhone {
  readonly slots = input.required<LayoutSlots>();
  readonly options = input<Options>({});

  protected readonly settings = computed(() =>
    readDashboardOptions(this.options()),
  );
}
