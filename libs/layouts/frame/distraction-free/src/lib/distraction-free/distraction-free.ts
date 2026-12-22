import { NgTemplateOutlet } from '@angular/common';
import { Component, input } from '@angular/core';
import { LayoutSlots } from '@marketplace/core/layout/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { PhoneSheet } from '@marketplace/design-system/bottom-sheet';
import { Button } from '@marketplace/design-system/button';
import { Icon } from '@marketplace/design-system/icon';
import { SkipLink } from '@marketplace/design-system/link';
import { DEFAULTS, readOptions } from '../distraction-free-options';

/** Two of these on one page, such as in the studio, need ids of their own. */
let count = 0;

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
  readonly options = input(DEFAULTS, { transform: readOptions });

  protected readonly menuId = `layout-menu-${count++}`;
}
