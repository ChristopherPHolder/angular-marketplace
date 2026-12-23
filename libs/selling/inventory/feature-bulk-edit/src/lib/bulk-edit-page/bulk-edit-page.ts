import {
  Component,
  computed,
  inject,
  linkedSignal,
  signal,
} from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Attempt } from '@marketplace/core/errors/util';
import {
  PageHeading,
  PageLayout,
  PageSection,
  Slot,
} from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectListAddress } from '@marketplace/core/navigation/data-access';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Permissions } from '@marketplace/core/permissions/util';
import { describePage } from '@marketplace/core/seo/data-access';
import { Alert } from '@marketplace/design-system/alert';
import { Button } from '@marketplace/design-system/button';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { ListingDraft } from '@marketplace/entities/listing/model';
import { InventoryStore } from '@marketplace/selling/inventory/data-access';
import {
  BulkChange,
  NO_CHANGE,
  planChange,
  possibleChanges,
} from '@marketplace/selling/inventory/util';
import { ListingChoice } from '@marketplace/selling/parts/ui';
import { ChangeForm } from '../change-form/change-form';
import { ChangePreview } from '../change-preview/change-preview';

/** What was done, and how to take it back. */
interface Done {
  readonly count: number;
  readonly failed: number;
  readonly before: ReadonlyMap<string, Partial<ListingDraft>>;
}

/** One change of price or stock for many listings, shown before it happens. */
@Component({
  selector: 'selling-bulk-edit-page',
  imports: [
    Alert,
    Button,
    ChangeForm,
    ChangePreview,
    ErrorMessage,
    ListingChoice,
    LoadingState,
    MarketLink,
    PageHeading,
    PageLayout,
    PageSection,
    Slot,
    TextPipe,
  ],
  templateUrl: './bulk-edit-page.html',
  styleUrl: './bulk-edit-page.scss',
})
export class BulkEditPage {
  private readonly store = inject(InventoryStore);
  private readonly permissions = inject(Permissions);
  private readonly address = injectListAddress({
    sort: 'title',
    filters: ['ids'],
  });

  protected readonly canManage = computed(() =>
    this.permissions.can('selling.inventory.manage'),
  );
  /** Starts with those somebody chose in the list. */
  protected readonly ids = linkedSignal<readonly string[]>(() =>
    this.address.filters().ids.split(',').filter(Boolean),
  );
  protected readonly text = signal('');
  protected readonly offered = this.store.list(() => ({
    text: this.text(),
    sort: 'title',
    pageSize: 50,
    filters: { status: 'live,reserved,paused,draft' },
  }));
  protected readonly listings = this.store.many(this.ids);

  protected readonly change = signal<BulkChange>(NO_CHANGE);
  protected readonly planned = computed(() =>
    planChange(this.listings.value() ?? [], this.change()),
  );
  private readonly possible = computed(() => possibleChanges(this.planned()));
  protected readonly count = computed(() => this.possible().size);

  protected readonly done = signal<Done | undefined>(undefined);
  protected readonly work = new Attempt();

  constructor() {
    describePage(() => ({ title: 'Bulk edit', isPrivate: true }));
  }

  protected async apply(): Promise<void> {
    const changes = this.possible();
    const before = new Map(
      this.planned()
        .filter(({ listing }) => changes.has(listing.id))
        .map(({ listing: { id, price, previousPrice, quantity } }) => [
          id,
          // Without a price from before it goes back to not being reduced.
          { price, previousPrice: previousPrice ?? price, quantity },
        ]),
    );
    await this.work.run(async () => {
      const failed = await this.store.changeAll(changes);
      for (const id of failed) before.delete(id);
      this.finish({ count: before.size, failed: failed.length, before });
    });
  }

  protected async undo({ before }: Done): Promise<void> {
    await this.work.run(async () => {
      await this.store.changeAll(before);
      this.finish(undefined);
    });
  }

  private finish(done: Done | undefined): void {
    this.done.set(done);
    this.change.set(NO_CHANGE);
    this.listings.reload();
  }
}
