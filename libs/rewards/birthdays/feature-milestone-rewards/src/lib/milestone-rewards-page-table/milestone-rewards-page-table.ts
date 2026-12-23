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
  CAMPAIGN_GOAL_OPTIONS,
  Campaign,
} from '@marketplace/entities/campaign/model';
import {
  CampaignLabel,
  CampaignTitlePipe,
} from '@marketplace/entities/campaign/ui';
import { MilestoneRewardsPageItem } from '../milestone-rewards-page-item/milestone-rewards-page-item';

/** One row for each. Where there is little room, every row becomes a card. */
@Component({
  selector: 'rewards-milestone-rewards-page-table',
  imports: [
    CampaignLabel,
    CampaignTitlePipe,
    Checkbox,
    ChoicePipe,
    DatePipe,
    MilestoneRewardsPageItem,
    MoneyPipe,
    SortHeader,
    SortedBy,
    Table,
    TableContainer,
    TextPipe,
  ],
  templateUrl: './milestone-rewards-page-table.html',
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
export class MilestoneRewardsPageTable {
  readonly items = input.required<readonly Campaign[]>();
  /** Lowest first, or highest first with `-` before the name. */
  readonly sort = model('');
  protected readonly goalOptions = CAMPAIGN_GOAL_OPTIONS;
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
