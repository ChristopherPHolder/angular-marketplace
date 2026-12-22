import { NgTemplateOutlet } from '@angular/common';
import { Component, computed, input } from '@angular/core';
import { Options } from '@marketplace/core/configuration/util';
import { LayoutSlots } from '@marketplace/core/layout/util';

import { TextPipe } from '@marketplace/core/localization/ui';
import { readSideMenuOptions } from '../side-menu-options';

/** The menu stays at the side with room to breathe. What else is worth knowing sits right below it. */
@Component({
  selector: 'layout-personal-side-menu-desktop',
  imports: [NgTemplateOutlet, TextPipe],
  templateUrl: './side-menu-desktop.html',
  styleUrl: './side-menu-desktop.scss',
  host: { '[attr.data-side]': 'settings().side' },
})
export class SideMenuDesktop {
  readonly slots = input.required<LayoutSlots>();
  readonly options = input<Options>({});

  protected readonly settings = computed(() =>
    readSideMenuOptions(this.options()),
  );
}
