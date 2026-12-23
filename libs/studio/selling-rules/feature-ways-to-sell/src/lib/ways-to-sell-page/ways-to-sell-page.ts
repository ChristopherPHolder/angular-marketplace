import { Component, inject } from '@angular/core';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { editSections } from '@marketplace/studio/markets/data-access';
import { DraftEditor } from '@marketplace/studio/markets/ui';
import {
  SellingRulesStore,
  Way,
} from '@marketplace/studio/selling-rules/data-access';
import { WayCard } from '../way-card/way-card';

/** What sellers can choose, and what each way asks of them. */
@Component({
  selector: 'studio-ways-to-sell-page',
  imports: [DraftEditor, PageHeading, PageLayout, Slot, WayCard],
  templateUrl: './ways-to-sell-page.html',
  styleUrl: './ways-to-sell-page.scss',
})
export class WaysToSellPage {
  protected readonly editing = editSections(
    'studio.selling-rules.manage',
    'selling',
  );
  protected readonly store = inject(SellingRulesStore);

  /** Somebody has to be able to sell something. */
  constructor() {
    describePage(() => ({
      title: 'Ways to sell',
      description:
        'How sellers can offer something here, for which kinds of listing, and for how long.',
      isPrivate: true,
    }));
  }

  protected isLast({ name }: Way): boolean {
    return this.store.ways().every((way) => way.isOpen === (way.name === name));
  }
}
