import {
  Component,
  computed,
  inject,
  linkedSignal,
  signal,
} from '@angular/core';
import { MarketStore } from '@marketplace/core/configuration/util';
import { FileSaver } from '@marketplace/core/documents/util';
import { Maps } from '@marketplace/core/maps/data-access';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { AmountPipe, TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { toCsv } from '@marketplace/core/reporting/util';
import { describePage } from '@marketplace/core/seo/data-access';
import { Alert } from '@marketplace/design-system/alert';
import { Button } from '@marketplace/design-system/button';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { Progress } from '@marketplace/design-system/progress';
import { Step, Stepper } from '@marketplace/design-system/stepper';
import { ListingLocation } from '@marketplace/entities/listing/model';
import { EditorStore } from '@marketplace/selling/editor/data-access';
import {
  ChosenKind,
  KindForm,
  PlaceForm,
} from '@marketplace/selling/editor/ui';
import {
  ColumnMatch,
  ImportRow,
  ImportTable,
  importFieldsOf,
  matchColumns,
  problemsIn,
  toEditorValues,
  toImportRows,
} from '@marketplace/selling/editor/util';
import { ColumnMatching } from '../column-matching/column-matching';
import { ImportRepair } from '../import-repair/import-repair';
import { ImportSource } from '../import-source/import-source';

/**
 * A whole table of things to sell: which column is what, what doesn't fit, and
 * then all of them at once. What fails comes back as a table again.
 */
@Component({
  selector: 'selling-import-listings-page',
  imports: [
    Alert,
    AmountPipe,
    Button,
    ColumnMatching,
    ImportRepair,
    ImportSource,
    KindForm,
    LoadingState,
    MarketLink,
    PageHeading,
    PageLayout,
    PlaceForm,
    Progress,
    Slot,
    Step,
    Stepper,
    TextPipe,
  ],
  templateUrl: './import-listings-page.html',
  styleUrl: './import-listings-page.scss',
})
export class ImportListingsPage {
  private readonly store = inject(EditorStore);
  private readonly market = inject(MarketStore);
  private readonly saver = inject(FileSaver);

  protected readonly step = signal(0);
  protected readonly kind = signal<ChosenKind>({ type: '', categoryId: '' });
  protected readonly place = signal<ListingLocation | undefined>(undefined);
  protected readonly table = signal<ImportTable | undefined>(undefined);

  protected readonly town = signal('');
  protected readonly towns = inject(Maps).places(this.town);
  private readonly allCategories = this.store.categories();
  protected readonly categories = computed(() =>
    this.allCategories.hasValue() ? this.allCategories.value().items : [],
  );
  protected readonly fields = computed(() => {
    const type = this.market.configuration().catalog[this.kind().type];
    return type ? importFieldsOf(type) : [];
  });
  /** Guessed again for another table, and otherwise as somebody left it. */
  protected readonly match = linkedSignal<ColumnMatch>(() =>
    matchColumns(this.table()?.columns ?? [], this.fields()),
  );
  protected readonly rows = linkedSignal<readonly ImportRow[]>(() => {
    const table = this.table();
    return table ? toImportRows(table, this.match()) : [];
  });
  protected readonly isKindKnown = computed(
    () => !!this.kind().type && !!this.kind().categoryId && !!this.place(),
  );
  protected readonly canAdd = computed(
    () =>
      this.rows().length > 0 && !problemsIn(this.rows(), this.fields()).length,
  );

  protected readonly done = signal<number | undefined>(undefined);
  protected readonly isBusy = signal(false);
  protected readonly added = signal(0);
  protected readonly failed = signal<readonly ImportRow[]>([]);

  constructor() {
    describePage(() => ({ title: 'Import listings', isPrivate: true }));
  }

  protected use(table: ImportTable): void {
    this.table.set(table);
    this.added.set(0);
    this.failed.set([]);
    this.step.set(2);
  }

  protected async add(status: 'draft' | 'review'): Promise<void> {
    const rows = this.rows();
    const start = {
      ...this.kind(),
      location: this.place(),
    };
    this.isBusy.set(true);
    this.done.set(0);
    const failed = await this.store.addAll(
      rows.map((row) => toEditorValues(row, this.fields(), start)),
      status,
      (done) => this.done.set(done),
    );
    this.isBusy.set(false);
    this.added.update((before) => before + rows.length - failed.length);
    this.failed.set(failed.map((index) => rows[index]));
    // Only what failed is left, so that nothing is added twice.
    this.rows.set(this.failed());
    this.step.set(4);
  }

  /** With their own columns, to repair them where they came from. */
  protected saveFailed(): void {
    const table = this.table();
    if (!table) return;
    const lines = this.failed().map(({ line }) => table.rows[line - 1]);
    this.saver.saveCsv('rows-to-repair', toCsv(table.columns, lines));
  }
}
