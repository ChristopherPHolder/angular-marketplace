import { Component, computed, inject } from '@angular/core';
import { ActionsMenu } from '@marketplace/core/actions/ui';
import { LoadFailure } from '@marketplace/core/errors/ui';
import {
  Arrangement,
  Each,
  PageLayout,
  RecordHeading,
  Slot,
} from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectRouteId } from '@marketplace/core/navigation/data-access';
import { describePage } from '@marketplace/core/seo/data-access';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { itemTitle } from '@marketplace/entities/item/model';
import {
  ItemHighlight,
  ItemInspector,
  ItemLabel,
  ItemTile,
  ItemTitlePipe,
} from '@marketplace/entities/item/ui';
import { BoxesStore } from '@marketplace/recurring/boxes/data-access';
import { BoxEditionPageFacts } from '../box-edition-page-facts/box-edition-page-facts';
import { BoxEditionPageStory } from '../box-edition-page-story/box-edition-page-story';

/** What goes into this edition. */
@Component({
  selector: 'recurring-box-edition-page',
  imports: [
    ActionsMenu,
    Arrangement,
    BoxEditionPageFacts,
    BoxEditionPageStory,
    Each,
    ItemHighlight,
    ItemInspector,
    ItemLabel,
    ItemTile,
    ItemTitlePipe,
    LoadFailure,
    LoadingState,
    PageLayout,
    RecordHeading,
    Slot,
    TextPipe,
  ],
  templateUrl: './box-edition-page.html',
  styles: `
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.25rem / 1.3 var(--font-heading);
    }
  `,
})
export class BoxEditionPage {
  private readonly store = inject(BoxesStore);

  protected readonly id = injectRouteId();
  protected readonly item = this.store.item(this.id);
  private readonly around = this.store.items(() => ({ pageSize: 5 }));
  protected readonly others = computed(() =>
    this.around.hasValue()
      ? this.around.value().items.filter(({ id }) => id !== this.id())
      : [],
  );

  constructor() {
    describePage(() => {
      const item = this.item.hasValue() ? this.item.value() : undefined;
      return {
        title: item ? itemTitle(item) : 'Box edition',
        description: item?.description,
        isPrivate: true,
      };
    });
  }
}
