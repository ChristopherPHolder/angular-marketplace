import { NgTemplateOutlet } from '@angular/common';
import { Component, computed, input } from '@angular/core';
import { Options } from '@marketplace/core/configuration/util';
import { LayoutItem } from '@marketplace/core/layout/util';
import { GAP_SIZES, readSidebarOptions } from '../sidebar-options';

/** The first widget is the main part, and the others share a narrow column beside it. */
@Component({
  selector: 'layout-sidebar-desktop',
  imports: [NgTemplateOutlet],
  templateUrl: './sidebar-desktop.html',
  styleUrl: './sidebar-desktop.scss',
  host: { '[style.--gap]': 'gap()' },
})
export class SidebarDesktop {
  readonly items = input.required<readonly LayoutItem[]>();
  readonly options = input<Options>({});

  protected readonly settings = computed(() =>
    readSidebarOptions(this.options()),
  );
  protected readonly gap = computed(() => GAP_SIZES[this.settings().gap]);
  protected readonly beside = computed(() => this.items().slice(1));
}
