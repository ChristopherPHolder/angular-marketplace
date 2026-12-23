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
  SUBSCRIPTION_PERIOD_OPTIONS,
  Subscription,
} from '@marketplace/entities/subscription/model';
import {
  SubscriptionLabel,
  SubscriptionTitlePipe,
} from '@marketplace/entities/subscription/ui';
import { CancellationRequestsPageItem } from '../cancellation-requests-page-item/cancellation-requests-page-item';

/** One row for each. Where there is little room, every row becomes a card. */
@Component({
  selector: 'recurring-cancellation-requests-page-table',
  imports: [
    CancellationRequestsPageItem,
    Checkbox,
    ChoicePipe,
    DatePipe,
    MoneyPipe,
    SortHeader,
    SortedBy,
    SubscriptionLabel,
    SubscriptionTitlePipe,
    Table,
    TableContainer,
    TextPipe,
  ],
  templateUrl: './cancellation-requests-page-table.html',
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
export class CancellationRequestsPageTable {
  readonly items = input.required<readonly Subscription[]>();
  /** Lowest first, or highest first with `-` before the name. */
  readonly sort = model('');
  protected readonly periodOptions = SUBSCRIPTION_PERIOD_OPTIONS;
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
