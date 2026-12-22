import { NgTemplateOutlet } from '@angular/common';
import { Component, input } from '@angular/core';
import { Options } from '@marketplace/core/configuration/util';
import { LayoutSlots } from '@marketplace/core/layout/util';

import { TextPipe } from '@marketplace/core/localization/ui';

/** Name and price stick to the top while everything else passes under them. */
@Component({
  selector: 'layout-details-sticky-summary-phone',
  imports: [NgTemplateOutlet, TextPipe],
  templateUrl: './sticky-summary-phone.html',
  styleUrl: './sticky-summary-phone.scss',
})
export class StickySummaryPhone {
  readonly slots = input.required<LayoutSlots>();
  readonly options = input<Options>({});
}
