import { NgTemplateOutlet } from '@angular/common';
import { Component, input } from '@angular/core';
import { LayoutSlots } from '@marketplace/core/layout/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { PhoneSheet } from '@marketplace/design-system/bottom-sheet';
import { Button } from '@marketplace/design-system/button';
import { Icon } from '@marketplace/design-system/icon';
import { SkipLink } from '@marketplace/design-system/link';
import { DISTRACTION_FREE_OPTIONS } from '../distraction-free-options';

/**
 * One quiet column in the middle. Whatever is around it stays grey until somebody
 * reaches for it, and the menu waits in a corner or at the very end.
 */
@Component({
  selector: 'layout-frame-distraction-free',
  imports: [Button, Icon, NgTemplateOutlet, PhoneSheet, SkipLink, TextPipe],
  templateUrl: './distraction-free.html',
  styleUrl: './distraction-free.scss',
  host: { '[attr.data-width]': 'options().width' },
})
export class DistractionFree {
  readonly slots = input.required<LayoutSlots>();
  readonly options = input(DISTRACTION_FREE_OPTIONS.standard, {
    transform: DISTRACTION_FREE_OPTIONS.read,
  });
}
