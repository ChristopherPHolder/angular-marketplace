import { NgTemplateOutlet } from '@angular/common';
import { Component, input } from '@angular/core';
import { LayoutSlots } from '@marketplace/core/layout/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { PhoneSheet } from '@marketplace/design-system/bottom-sheet';
import { Button } from '@marketplace/design-system/button';
import { Icon } from '@marketplace/design-system/icon';
import { SkipLink } from '@marketplace/design-system/link';
import { DEFAULTS, readOptions } from '../header-and-footer-options';

/** Two of these on one page, such as in the studio, need ids of their own. */
let count = 0;

/**
 * The classic shop: everything in one centered measure, with the menu in the
 * header or in a row of its own. On a phone the menu comes in from the side.
 */
@Component({
  selector: 'layout-frame-header-and-footer',
  imports: [Button, Icon, NgTemplateOutlet, PhoneSheet, SkipLink, TextPipe],
  templateUrl: './header-and-footer.html',
  styleUrl: './header-and-footer.scss',
  host: {
    '[attr.data-width]': 'options().width',
    '[attr.data-navigation]': 'options().navigation',
  },
})
export class HeaderAndFooter {
  readonly slots = input.required<LayoutSlots>();
  readonly options = input(DEFAULTS, { transform: readOptions });

  protected readonly menuId = `layout-menu-${count++}`;
}
