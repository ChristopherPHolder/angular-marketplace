import { NgTemplateOutlet } from '@angular/common';
import { Component, computed, input, signal } from '@angular/core';
import { Options } from '@marketplace/core/configuration/util';
import { LayoutItem } from '@marketplace/core/layout/util';
import { TabKeys } from '../tab-keys';
import { readTabsOptions } from '../tabs-options';

let instances = 0;

/**
 * Tabs above the widgets, or in a column beside them. Closed tabs stay in the page:
 * search engines read them, and the browser's own search opens the right one.
 */
@Component({
  selector: 'layout-tabs-desktop',
  imports: [NgTemplateOutlet, TabKeys],
  templateUrl: './tabs-desktop.html',
  styleUrl: './tabs-desktop.scss',
})
export class TabsDesktop {
  readonly items = input.required<readonly LayoutItem[]>();
  readonly options = input<Options>({});

  protected readonly settings = computed(() => readTabsOptions(this.options()));
  protected readonly id = `layout-tabs-desktop-${instances++}`;
  protected readonly chosen = signal(0);
  protected readonly current = computed(() =>
    Math.min(this.chosen(), Math.max(0, this.items().length - 1)),
  );
}
