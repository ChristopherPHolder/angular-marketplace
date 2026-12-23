import { Component, computed, input, model } from '@angular/core';
import {
  ChoicePipe,
  DatePipe,
  MoneyPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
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
import {
  DOCUMENT_KIND_OPTIONS,
  Document,
} from '@marketplace/entities/document/model';
import {
  DocumentLabel,
  DocumentTitlePipe,
} from '@marketplace/entities/document/ui';
import { BankGuaranteesPageItem } from '../bank-guarantees-page-item/bank-guarantees-page-item';

/** One row for each. Where there is little room, every row becomes a card. */
@Component({
  selector: 'treasury-bank-guarantees-page-table',
  imports: [
    BankGuaranteesPageItem,
    Checkbox,
    ChoicePipe,
    DatePipe,
    DocumentLabel,
    DocumentTitlePipe,
    MoneyPipe,
    SortHeader,
    SortedBy,
    Table,
    TableContainer,
    TextPipe,
  ],
  templateUrl: './bank-guarantees-page-table.html',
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
export class BankGuaranteesPageTable {
  readonly items = input.required<readonly Document[]>();
  /** Lowest first, or highest first with `-` before the name. */
  readonly sort = model('');
  protected readonly kindOptions = DOCUMENT_KIND_OPTIONS;
  readonly chosen = model<Selection>(NOTHING_SELECTED);

  private readonly ids = computed(() => this.items().map(({ id }) => id));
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
