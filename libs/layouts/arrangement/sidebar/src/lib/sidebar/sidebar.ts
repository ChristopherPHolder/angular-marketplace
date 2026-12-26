import { NgTemplateOutlet } from '@angular/common';
import { Component, computed, input } from '@angular/core';
import { DISTANCES, LayoutItem } from '@marketplace/core/layout/util';
import { SIDEBAR_OPTIONS } from '../sidebar-options';

/**
 * The first widget is the main part, or as many as the market says, and the others share a narrow column beside it.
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
  readonly options = input(SIDEBAR_OPTIONS.standard, {
    transform: SIDEBAR_OPTIONS.read,
  });

  protected readonly distances = DISTANCES;
  protected readonly main = computed(() =>
    this.items().slice(0, this.options().main),
  );
  protected readonly beside = computed(() =>
    this.items().slice(this.options().main),
  );
}
