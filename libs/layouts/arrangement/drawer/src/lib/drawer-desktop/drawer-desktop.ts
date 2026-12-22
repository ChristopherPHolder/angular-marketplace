import { NgTemplateOutlet } from '@angular/common';
import { Component, computed, input } from '@angular/core';
import { Options } from '@marketplace/core/configuration/util';
import { LayoutItem } from '@marketplace/core/layout/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { readDrawerOptions } from '../drawer-options';
import { Modal } from '../modal';

let instances = 0;

/** A panel from the side, over the full height. What is inside loads when it opens. */
@Component({
  selector: 'layout-drawer-desktop',
  imports: [Modal, NgTemplateOutlet, TextPipe],
  templateUrl: './drawer-desktop.html',
  styleUrl: './drawer-desktop.scss',
})
export class DrawerDesktop {
  readonly items = input.required<readonly LayoutItem[]>();
  readonly options = input<Options>({});

  protected readonly settings = computed(() =>
    readDrawerOptions(this.options()),
  );
  protected readonly id = `layout-drawer-desktop-${instances++}`;
  protected readonly label = computed(
    () => this.settings().label || this.items().at(0)?.label,
  );
}
