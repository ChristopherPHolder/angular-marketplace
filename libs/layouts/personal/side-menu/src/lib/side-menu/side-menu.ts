import { NgTemplateOutlet } from '@angular/common';
import { Component, input } from '@angular/core';
import { LayoutSlots, Only } from '@marketplace/core/layout/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { PhoneSheet } from '@marketplace/design-system/bottom-sheet';
import { Button } from '@marketplace/design-system/button';
import { Icon } from '@marketplace/design-system/icon';
import { DEFAULTS, readOptions } from '../side-menu-options';

/** Two of these on one page, such as in the studio, need ids of their own. */
let count = 0;

/**
 * The menu stays at the side with room to breathe, and what else is worth knowing
 * sits right below it. On a phone it is one line that opens into the full list.
 */
@Component({
  selector: 'layout-personal-side-menu',
  imports: [Button, Icon, NgTemplateOutlet, Only, PhoneSheet, TextPipe],
  templateUrl: './side-menu.html',
  styleUrl: './side-menu.scss',
  host: {
    '[attr.data-side]': 'options().side',
    '[class.with-card]': 'options().card',
  },
})
export class SideMenu {
  readonly slots = input.required<LayoutSlots>();
  readonly options = input(DEFAULTS, { transform: readOptions });

  protected readonly menuId = `layout-menu-${count++}`;
}
