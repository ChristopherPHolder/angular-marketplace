import {
  Component,
  booleanAttribute,
  computed,
  contentChildren,
  inject,
  input,
  model,
  output,
} from '@angular/core';
import { Page } from '@marketplace/core/api/util';
import { LoadFailure } from '@marketplace/core/errors/ui';
import { PersonalStore } from '@marketplace/core/configuration/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import {
  ListChange,
  ListFilter,
  ListState,
  NOTHING_SELECTED,
  Selection,
  TableColumn,
  TableSort,
  readTableChoices,
  readTableSort,
  shownColumns,
  writeTableSort,
} from '@marketplace/core/tables/util';
import { IconName } from '@marketplace/design-system/icon';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { DataTable } from '../data-table/data-table';
import { TableCell } from '../data-table/table-cell';
import { ListEmpty } from '../list-empty/list-empty';
import { ListFilters } from '../list-filters/list-filters';
import { ListPages } from '../list-pages/list-pages';
import { ListToolbar } from '../list-toolbar/list-toolbar';
import { TableChoicesPanel } from '../table-choices/table-choices';

/**
 * A page full of records to search, narrow down, sort and leaf through. The page
 * around it only says what the columns are and what stands in them:
 *
 * ```html
 * <core-record-table label="Orders" searchLabel="Search in orders"
 *   [columns]="columns" [fields]="filters" [id]="idOf" [state]="address"
 *   [page]="orders.value()" [error]="orders.error()" (retry)="orders.reload()">
 *   <ng-template coreTableCell="number" [coreTableCellOf]="rows()" let-order>…</ng-template>
 * </core-record-table>
 * ```
 *
 * What is inside `coreBulkActions` appears once rows are chosen.
 */
@Component({
  selector: 'core-record-table',
  imports: [
    DataTable,
    ListEmpty,
    ListFilters,
    ListPages,
    ListToolbar,
    LoadFailure,
    LoadingState,
    TableChoicesPanel,
    TextPipe,
  ],
  templateUrl: './record-table.html',
  styleUrl: './record-table.scss',
})
export class RecordTable<T> {
  /** Texts are in English and go through the market's texts. */
  readonly label = input.required<string>();
  readonly searchLabel = input.required<string>();
  readonly columns = input.required<readonly TableColumn<T>[]>();
  readonly fields = input<readonly ListFilter[]>([]);
  readonly state = input.required<ListState>();
  readonly id = input.required<(row: T) => string>();
  /** What a row is called, to tell the checkboxes apart. */
  readonly rowLabel = input<(row: T) => string>();

  /** Nothing as long as it loads. */
  readonly page = input.required<Page<T> | undefined>();
  readonly error = input<unknown>();
  /** For a list that is here already: it narrows down while somebody types. */
  readonly live = input(false, { transform: booleanAttribute });
  readonly selectable = input(false, { transform: booleanAttribute });
  readonly busy = input(false, { transform: booleanAttribute });
  readonly emptyHeading = input('Nothing here yet');
  readonly emptyHint = input('');
  readonly emptyIcon = input<IconName>('list');
  /**
   * A name for this table, such as `orders`. With one, people choose its
   * columns and keep searches, and groups can be given theirs.
   */
  readonly keepAs = input('');

  readonly selected = model<Selection>(NOTHING_SELECTED);
  readonly retry = output();

  protected readonly cells = contentChildren<TableCell<T>>(TableCell);
  protected readonly sort = computed(() => readTableSort(this.state().sort()));
  private readonly personal = inject(PersonalStore);
  protected readonly shown = computed(() => {
    const table = this.keepAs();
    if (!table) return this.columns();
    const { values } = this.personal.read(`table:${table}`);
    return shownColumns(this.columns(), readTableChoices(values));
  });

  protected show(changes: ListChange): void {
    // What isn't in sight anymore must not be changed by accident.
    this.selected.set(NOTHING_SELECTED);
    this.state().show(changes);
  }

  protected sortBy(sort: TableSort | undefined): void {
    this.show({ sort: writeTableSort(sort) });
  }
}
