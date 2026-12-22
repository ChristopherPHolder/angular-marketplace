import { NgTemplateOutlet } from '@angular/common';
import { Component, input, signal } from '@angular/core';
import { LayoutSlots, Only } from '@marketplace/core/layout/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Button } from '@marketplace/design-system/button';
import { Icon } from '@marketplace/design-system/icon';
import { SPLIT_SCREEN_OPTIONS } from '../split-screen-options';

/**
 * Half the window belongs to the pictures and never moves, the other half is the
 * listing. On a phone they keep the upper half, and a button gives them all of it.
 */
@Component({
  selector: 'layout-details-split-screen',
  imports: [Button, Icon, NgTemplateOutlet, Only, TextPipe],
  templateUrl: './split-screen.html',
  styleUrl: './split-screen.scss',
  host: {
    '[attr.data-media-side]': 'options().mediaSide',
    '[style.--share]': 'options().mediaShare',
  },
})
export class SplitScreen {
  readonly slots = input.required<LayoutSlots>();
  readonly options = input(SPLIT_SCREEN_OPTIONS.standard, {
    transform: SPLIT_SCREEN_OPTIONS.read,
  });

  protected readonly large = signal(false);
}
