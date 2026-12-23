import { Component, computed, input, model } from '@angular/core';
import {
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
import { Review } from '@marketplace/entities/review/model';
import { ReviewLabel, ReviewTitlePipe } from '@marketplace/entities/review/ui';
import { VisitRatingsPageItem } from '../visit-ratings-page-item/visit-ratings-page-item';

/** One row for each. Where there is little room, every row becomes a card. */
@Component({
  selector: 'field-service-visit-ratings-page-table',
  imports: [
    Checkbox,
    DatePipe,
    NumberPipe,
    ReviewLabel,
    ReviewTitlePipe,
    SortHeader,
    SortedBy,
    Table,
    TableContainer,
    TextPipe,
    VisitRatingsPageItem,
  ],
  templateUrl: './visit-ratings-page-table.html',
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
export class VisitRatingsPageTable {
  readonly items = input.required<readonly Review[]>();
  /** Lowest first, or highest first with `-` before the name. */
  readonly sort = model('');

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
