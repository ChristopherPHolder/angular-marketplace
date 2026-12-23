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
  MARKETING_CAMPAIGN_CHANNEL_OPTIONS,
  MarketingCampaign,
} from '@marketplace/entities/marketing-campaign/model';
import {
  MarketingCampaignLabel,
  MarketingCampaignTitlePipe,
} from '@marketplace/entities/marketing-campaign/ui';
import { CustomerJourneysPageItem } from '../customer-journeys-page-item/customer-journeys-page-item';

/** One row for each. Where there is little room, every row becomes a card. */
@Component({
  selector: 'marketing-customer-journeys-page-table',
  imports: [
    Checkbox,
    ChoicePipe,
    CustomerJourneysPageItem,
    DatePipe,
    MarketingCampaignLabel,
    MarketingCampaignTitlePipe,
    MoneyPipe,
    SortHeader,
    SortedBy,
    Table,
    TableContainer,
    TextPipe,
  ],
  templateUrl: './customer-journeys-page-table.html',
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
export class CustomerJourneysPageTable {
  readonly items = input.required<readonly MarketingCampaign[]>();
  /** Lowest first, or highest first with `-` before the name. */
  readonly sort = model('');
  protected readonly channelOptions = MARKETING_CAMPAIGN_CHANNEL_OPTIONS;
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
