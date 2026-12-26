import {
  Component,
  computed,
  inject,
  input,
  model,
  output,
  signal,
} from '@angular/core';
import { KindLabel } from '@marketplace/core/kinds/ui';
import {
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { SortedBy } from '@marketplace/core/tables/ui';
import {
  NOTHING_SELECTED,
  Selection,
  selectionState,
  toggle,
  toggleAll,
} from '@marketplace/core/tables/util';
import { Badge } from '@marketplace/design-system/badge';
import { Button } from '@marketplace/design-system/button';
import { Checkbox } from '@marketplace/design-system/checkbox';
import {
  SortHeader,
  Table,
  TableContainer,
} from '@marketplace/design-system/table';
import {
  Listing,
  LISTING_KIND,
  ListingStatus,
} from '@marketplace/entities/listing/model';
import { ListingPicture } from '@marketplace/entities/listing/ui';
import { InventoryStore } from '@marketplace/selling/inventory/data-access';
import { listingSteps } from '@marketplace/selling/inventory/util';
import { QuickEdit } from '../quick-edit/quick-edit';

export interface Move {
  readonly listing: Listing;
  readonly status: ListingStatus;
}

/** How each listing does, and what a seller can do with it right here. */
@Component({
  selector: 'selling-inventory-table',
  imports: [
    Badge,
    Button,
    Checkbox,
    KindLabel,
    ListingPicture,
    MarketLink,
    MoneyPipe,
    NumberPipe,
    QuickEdit,
    SortHeader,
    SortedBy,
    Table,
    TableContainer,
    TextPipe,
  ],
  templateUrl: './inventory-table.html',
  styleUrl: './inventory-table.scss',
})
export class InventoryTable {
  protected readonly listingKind = LISTING_KIND;
  private readonly store = inject(InventoryStore);

  readonly listings = input.required<readonly Listing[]>();
  /** Whether this person may change something, and not only look. */
  readonly canManage = input(false);
  readonly sort = model('');
  readonly chosen = model<Selection>(NOTHING_SELECTED);
  readonly moved = output<Move>();

  /** The one whose price and stock are being changed. */
  protected readonly edited = signal<string | undefined>(undefined);
  protected readonly rows = computed(() =>
    this.listings().map((listing) => ({
      listing,
      steps: listingSteps(this.store.nextOf(listing)).slice(0, 2),
    })),
  );
  private readonly ids = computed(() => this.listings().map(({ id }) => id));
  protected readonly state = computed(() =>
    selectionState(this.chosen(), this.ids()),
  );

  protected choose(id: string): void {
    this.chosen.update((chosen) => toggle(chosen, id));
  }

  protected chooseAll(): void {
    this.chosen.update((chosen) => toggleAll(chosen, this.ids()));
  }
}
