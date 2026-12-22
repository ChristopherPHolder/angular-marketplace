import { NgTemplateOutlet } from '@angular/common';
import { Component, computed, input } from '@angular/core';
import { LayoutItem } from '@marketplace/core/layout/util';
import { GAPS, SIDEBAR_DEFAULTS, readSidebarOptions } from '../sidebar-options';

/**
 * The first widget is the main part, and the others share a narrow column beside it.
 * Without room for that they are folded parts below, each with its name.
 */
@Component({
  selector: 'layout-sidebar',
  imports: [NgTemplateOutlet],
  templateUrl: './sidebar.html',
  styleUrl: './sidebar.scss',
})
export class Sidebar {
  readonly items = input.required<readonly LayoutItem[]>();
  readonly options = input(SIDEBAR_DEFAULTS, { transform: readSidebarOptions });

  protected readonly gaps = GAPS;
  protected readonly beside = computed(() => this.items().slice(1));
}
