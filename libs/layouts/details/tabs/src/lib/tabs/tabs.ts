import { NgTemplateOutlet } from '@angular/common';
import { Component, computed, inject, input } from '@angular/core';
import { OpenItem } from '@marketplace/core/layout/ui';
import { LayoutSlots, Only } from '@marketplace/core/layout/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { SwipeArea } from '@marketplace/core/motion/ui';
import { TabKeys } from '@marketplace/design-system/tabs';
import { UniqueIds } from '@marketplace/toolkit/ids';
import { TABS_OPTIONS } from '../tabs-options';

const TABS = [
  { id: 'main', label: 'Details' },
  { id: 'side', label: 'Good to know' },
  { id: 'related', label: 'Similar' },
] as const;

/**
 * Everything important fits one screen, and the rest is one click away in tabs. On
 * a phone they stick to the top, swiping goes from one to the next, and the
 * buttons wait at the bottom.
 */
@Component({
  selector: 'layout-details-tabs',
  imports: [NgTemplateOutlet, Only, OpenItem, SwipeArea, TabKeys, TextPipe],
  templateUrl: './tabs.html',
  styleUrl: './tabs.scss',
  host: { '[attr.data-list]': 'options().list' },
})
export class Tabs {
  readonly slots = input.required<LayoutSlots>();
  readonly options = input(TABS_OPTIONS.standard, {
    transform: TABS_OPTIONS.read,
  });

  protected readonly id = inject(UniqueIds).next('layout-tab') + '-';
  protected readonly tabs = computed(() =>
    TABS.flatMap((tab) => {
      const slot = this.slots()[tab.id];
      return slot ? [{ ...slot, ...tab }] : [];
    }),
  );
}
