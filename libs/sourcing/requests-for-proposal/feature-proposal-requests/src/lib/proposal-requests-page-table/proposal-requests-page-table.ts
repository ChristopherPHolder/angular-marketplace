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
import { QUOTE_KIND_OPTIONS, Quote } from '@marketplace/entities/quote/model';
import { QuoteLabel, QuoteTitlePipe } from '@marketplace/entities/quote/ui';
import { ProposalRequestsPageItem } from '../proposal-requests-page-item/proposal-requests-page-item';

/** One row for each. Where there is little room, every row becomes a card. */
@Component({
  selector: 'sourcing-proposal-requests-page-table',
  imports: [
    Checkbox,
    ChoicePipe,
    DatePipe,
    MoneyPipe,
    ProposalRequestsPageItem,
    QuoteLabel,
    QuoteTitlePipe,
    SortHeader,
    SortedBy,
    Table,
    TableContainer,
    TextPipe,
  ],
  templateUrl: './proposal-requests-page-table.html',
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
export class ProposalRequestsPageTable {
  readonly items = input.required<readonly Quote[]>();
  /** Lowest first, or highest first with `-` before the name. */
  readonly sort = model('');
  protected readonly kindOptions = QUOTE_KIND_OPTIONS;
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
