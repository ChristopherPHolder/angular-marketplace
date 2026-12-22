import { Component, computed, inject, signal } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { toWords } from '@marketplace/core/layout/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Badge } from '@marketplace/design-system/badge';
import { SearchField } from '@marketplace/design-system/search-field';
import {
  SegmentedControl,
  SegmentedOption,
} from '@marketplace/design-system/segmented-control';
import { Skeleton } from '@marketplace/design-system/skeleton';
import { LayoutsStore } from '@marketplace/studio/layouts/data-access';
import { groupBy } from '@marketplace/toolkit/collections';

/** Every page of the market, by the part of the business it belongs to. */
@Component({
  selector: 'studio-pages-page',
  imports: [
    Badge,
    ErrorMessage,
    MarketLink,
    PageHeading,
    PageLayout,
    SearchField,
    SegmentedControl,
    SegmentedOption,
    Skeleton,
    Slot,
    TextPipe,
  ],
  templateUrl: './pages-page.html',
  styleUrl: './pages-page.scss',
})
export class PagesPage {
  protected readonly store = inject(LayoutsStore);
  protected readonly wanted = signal('');
  /** Most pages work as they come, so the ones a market arranged are first. */
  protected readonly shown = signal<'arranged' | 'all'>('arranged');

  protected readonly groups = computed(() => {
    const words = this.wanted().toLowerCase().split(/\s+/).filter(Boolean);
    const pages = this.store
      .pages()
      .filter(({ block, configuration, isOn }) => {
        if (words.length) {
          const about = `${block.label} ${block.module}`.toLowerCase();
          return words.every((word) => about.includes(word));
        }
        return this.shown() === 'arranged' ? configuration : isOn;
      });
    const byArea = groupBy(pages, ({ block }) => block.module.split('/')[0]);
    return [...byArea].map(([area, pages]) => ({
      area,
      label: toWords(area),
      pages,
    }));
  });

  constructor() {
    describePage(() => ({
      title: 'Pages',
      description: 'Every page of the market, and what it is made of.',
      isPrivate: true,
    }));
  }
}
