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
  PROMOTION_KIND_OPTIONS,
  Promotion,
} from '@marketplace/entities/promotion/model';
import {
  PromotionLabel,
  PromotionTitlePipe,
} from '@marketplace/entities/promotion/ui';
import { PromotionalSlotsPageItem } from '../promotional-slots-page-item/promotional-slots-page-item';

/** One row for each. Where there is little room, every row becomes a card. */
@Component({
  selector: 'merchandising-promotional-slots-page-table',
  imports: [
    Checkbox,
    ChoicePipe,
    DatePipe,
    MoneyPipe,
    PromotionLabel,
    PromotionTitlePipe,
    PromotionalSlotsPageItem,
    SortHeader,
    SortedBy,
    Table,
    TableContainer,
    TextPipe,
  ],
  templateUrl: './promotional-slots-page-table.html',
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
export class PromotionalSlotsPageTable {
  readonly items = input.required<readonly Promotion[]>();
  /** Lowest first, or highest first with `-` before the name. */
  readonly sort = model('');
  protected readonly kindOptions = PROMOTION_KIND_OPTIONS;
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
