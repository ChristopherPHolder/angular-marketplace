import { NgTemplateOutlet } from '@angular/common';
import {
  Component,
  ElementRef,
  input,
  viewChild,
  viewChildren,
} from '@angular/core';
import { OpenItem } from '@marketplace/core/layout/ui';
import { LayoutItem, Only } from '@marketplace/core/layout/util';
import { FadingEdges } from '@marketplace/design-system/scroll-area';
import { TabKeys } from '@marketplace/design-system/tabs';
import { TABS_OPTIONS } from '../tabs-options';

/**
 * Tabs above the widgets, or in a column beside them. In a narrow place they are a bar
 * that scrolls sideways and stays at the top. Closed tabs stay in the page: search
 * engines read them, and the browser's own search opens the right one.
 */
@Component({
  selector: 'layout-tabs',
  imports: [FadingEdges, NgTemplateOutlet, Only, OpenItem, TabKeys],
  templateUrl: './tabs.html',
  styleUrl: './tabs.scss',
})
export class Tabs {
  readonly items = input.required<readonly LayoutItem[]>();
  readonly options = input(TABS_OPTIONS.standard, {
    transform: TABS_OPTIONS.read,
  });

  private readonly opened = viewChild.required<OpenItem<LayoutItem>>(OpenItem);
  private readonly edges = viewChild.required(FadingEdges);
  private readonly tabs = viewChildren<ElementRef<HTMLElement>>('tab');

  protected show(item: LayoutItem): void {
    this.opened().open(item);
    this.edges().show(this.tabs()[this.items().indexOf(item)]?.nativeElement);
  }
}
