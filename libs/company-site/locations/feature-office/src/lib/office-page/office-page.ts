import { Component, computed, inject } from '@angular/core';
import { LocationsStore } from '@marketplace/company-site/locations/data-access';
import { ActionsMenu } from '@marketplace/core/actions/ui';
import { LoadFailure } from '@marketplace/core/errors/ui';
import { Attempt } from '@marketplace/core/errors/util';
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
import { Alert } from '@marketplace/design-system/alert';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { Store, storeTitle } from '@marketplace/entities/store/model';
import {
  StoreHighlight,
  StoreInspector,
  StoreLabel,
  StoreTile,
  StoreTitlePipe,
} from '@marketplace/entities/store/ui';
import { OfficePageFacts } from '../office-page-facts/office-page-facts';
import { OfficePageStory } from '../office-page-story/office-page-story';

/** Address, hours and how to get there. */
@Component({
  selector: 'company-site-office-page',
  imports: [
    ActionsMenu,
    Alert,
    Arrangement,
    Each,
    LoadFailure,
    LoadingState,
    OfficePageFacts,
    OfficePageStory,
    PageLayout,
    RecordHeading,
    Slot,
    StoreHighlight,
    StoreInspector,
    StoreLabel,
    StoreTile,
    StoreTitlePipe,
    TextPipe,
  ],
  templateUrl: './office-page.html',
  styles: `
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.25rem / 1.3 var(--font-heading);
    }
  `,
})
export class OfficePage {
  private readonly store = inject(LocationsStore);

  protected readonly saving = new Attempt();

  protected readonly id = injectRouteId();
  protected readonly shop = this.store.one(this.id);
  private readonly around = this.store.list(() => ({ pageSize: 5 }));
  protected readonly others = computed(() =>
    this.around.hasValue()
      ? this.around.value().items.filter(({ id }) => id !== this.id())
      : [],
  );

  constructor() {
    describePage(() => {
      const shop = this.shop.hasValue() ? this.shop.value() : undefined;
      return {
        title: shop ? storeTitle(shop) : 'Office',
        description: shop?.note,
        image: shop?.picture?.src,
      };
    });
  }

  protected async save(changes: Partial<Store>): Promise<void> {
    const shop = this.shop.value();
    if (!shop) return;
    await this.saving.run(async () =>
      this.shop.set(await this.store.change(shop.id, changes)),
    );
  }
}
