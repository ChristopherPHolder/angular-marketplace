import { NgTemplateOutlet } from '@angular/common';
import { Component, input, signal } from '@angular/core';
import { Options } from '@marketplace/core/configuration/util';
import { LayoutSlots } from '@marketplace/core/layout/util';

import { TextPipe } from '@marketplace/core/localization/ui';

/** Pictures keep the upper half and the text moves below them. A button gives them the whole screen. */
@Component({
  selector: 'layout-details-split-screen-phone',
  imports: [NgTemplateOutlet, TextPipe],
  templateUrl: './split-screen-phone.html',
  styleUrl: './split-screen-phone.scss',
})
export class SplitScreenPhone {
  readonly slots = input.required<LayoutSlots>();
  readonly options = input<Options>({});

  protected readonly large = signal(false);
}
