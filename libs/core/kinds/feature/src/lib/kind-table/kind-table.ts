import {
  Component,
  booleanAttribute,
  computed,
  input,
  model,
} from '@angular/core';
import { KindCell } from '@marketplace/core/kinds/ui';
import {
  Kind,
  Thing,
  columnsOf,
  isSortable,
} from '@marketplace/core/kinds/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { SortedBy } from '@marketplace/core/tables/ui';
import {
  NOTHING_SELECTED,
  Selection,
  selectionState,
  toggle,
  toggleAll,
} from '@marketplace/core/tables/util';
import { Checkbox } from '@marketplace/design-system/checkbox';
import {
  SortHeader,
  Table,
  TableContainer,
} from '@marketplace/design-system/table';
import { KindItem } from '../kind-item/kind-item';

/** One row for each. Where there is little room, every row becomes a card. */
@Component({
  selector: 'core-kind-table',
  imports: [
    Checkbox,
    KindCell,
    KindItem,
    SortHeader,
    SortedBy,
    Table,
    TableContainer,
    TextPipe,
  ],
  templateUrl: './kind-table.html',
  styles: `
    :host {
      display: block;
    }
    th[scope='row'] {
      font-weight: inherit;
    }
    ds-checkbox {
      display: inline-flex;
    }
  `,
})
export class KindTable<T extends Thing> {
  readonly kind = input.required<Kind<T>>();
  readonly all = input.required<readonly T[]>();
  /** What they are together, for people who can't see them. */
  readonly label = input.required<string>();
  readonly link = input<string>();
  /** Somebody's own, so nobody has to read whose they are. */
  readonly isMine = input(false, { transform: booleanAttribute });
  readonly selectable = input(false, { transform: booleanAttribute });
  /** Lowest first, or highest first with `-` before the name. */
  readonly sort = model('');
  readonly chosen = model<Selection>(NOTHING_SELECTED);

  protected readonly columns = computed(() =>
    columnsOf(this.kind()).map((field) => ({
      field,
      isSortable: isSortable(field),
      isNumeric: isSortable(field) && field.kind !== 'date',
    })),
  );
  private readonly ids = computed(() => this.all().map(({ id }) => id));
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
