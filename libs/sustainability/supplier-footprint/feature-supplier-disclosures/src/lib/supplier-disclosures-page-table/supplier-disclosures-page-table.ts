import { Component, computed, input, model } from '@angular/core';
import {
  ChoicePipe,
  DatePipe,
  NumberPipe,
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
import { FORM_KIND_OPTIONS, Form } from '@marketplace/entities/form/model';
import { FormLabel, FormTitlePipe } from '@marketplace/entities/form/ui';
import { SupplierDisclosuresPageItem } from '../supplier-disclosures-page-item/supplier-disclosures-page-item';

/** One row for each. Where there is little room, every row becomes a card. */
@Component({
  selector: 'sustainability-supplier-disclosures-page-table',
  imports: [
    Checkbox,
    ChoicePipe,
    DatePipe,
    FormLabel,
    FormTitlePipe,
    NumberPipe,
    SortHeader,
    SortedBy,
    SupplierDisclosuresPageItem,
    Table,
    TableContainer,
    TextPipe,
  ],
  templateUrl: './supplier-disclosures-page-table.html',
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
export class SupplierDisclosuresPageTable {
  readonly items = input.required<readonly Form[]>();
  /** Lowest first, or highest first with `-` before the name. */
  readonly sort = model('');
  protected readonly kindOptions = FORM_KIND_OPTIONS;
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
