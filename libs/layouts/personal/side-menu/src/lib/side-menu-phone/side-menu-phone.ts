import { NgTemplateOutlet } from '@angular/common';
import { Component, computed, input } from '@angular/core';
import { Options } from '@marketplace/core/configuration/util';
import { LayoutSlots } from '@marketplace/core/layout/util';

import { TextPipe } from '@marketplace/core/localization/ui';
import { readSideMenuOptions } from '../side-menu-options';

/** The menu is one line that says where you are, and unfolds into the full list. */
@Component({
  selector: 'layout-personal-side-menu-phone',
  imports: [NgTemplateOutlet, TextPipe],
  templateUrl: './side-menu-phone.html',
  styleUrl: './side-menu-phone.scss',
})
export class SideMenuPhone {
  readonly slots = input.required<LayoutSlots>();
  readonly options = input<Options>({});

  protected readonly settings = computed(() =>
    readSideMenuOptions(this.options()),
  );
}
