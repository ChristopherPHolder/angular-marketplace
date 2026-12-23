import {
  Component,
  booleanAttribute,
  computed,
  input,
  output,
  signal,
} from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import {
  MARKETING_CAMPAIGN_STATUSES,
  MarketingCampaign,
  nextMarketingCampaignStatuses,
} from '@marketplace/entities/marketing-campaign/model';

import { MarketingCampaignLabel } from '../marketing-campaign-label/marketing-campaign-label';
import { MarketingCampaignTitlePipe } from '../marketing-campaign-title-pipe';

/** Tick several marketing campaigns to take them out as a table or move them on together. */
@Component({
  selector: 'entity-marketing-campaign-bulk',
  imports: [
    MarketingCampaignLabel,
    MarketingCampaignTitlePipe,
    NumberPipe,
    TextPipe,
  ],
  templateUrl: './marketing-campaign-bulk.html',
  styleUrl: './marketing-campaign-bulk.scss',
})
export class MarketingCampaignBulk {
  readonly marketingCampaigns = input.required<readonly MarketingCampaign[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();
  /** Whether the page can move them on. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly moved = output<{
    readonly ids: readonly string[];
    readonly status: MarketingCampaign['status'];
  }>();

  protected readonly chosen = signal<ReadonlySet<string>>(new Set());
  protected readonly csv = signal('');
  /** What every chosen one may become. */
  protected readonly steps = computed(() => {
    const picked = this.marketingCampaigns().filter(({ id }) =>
      this.chosen().has(id),
    );
    return MARKETING_CAMPAIGN_STATUSES.filter(
      ({ value }) =>
        picked.length > 0 &&
        picked.every((one) =>
          nextMarketingCampaignStatuses(one).includes(value),
        ),
    );
  });

  protected move(status: MarketingCampaign['status']): void {
    this.moved.emit({ ids: [...this.chosen()], status });
    this.none();
  }

  protected tick(id: string): void {
    const next = new Set(this.chosen());
    if (!next.delete(id)) next.add(id);
    this.chosen.set(next);
  }

  protected all(): void {
    this.chosen.set(new Set(this.marketingCampaigns().map(({ id }) => id)));
  }

  protected none(): void {
    this.chosen.set(new Set());
    this.csv.set('');
  }

  protected exportChosen(): void {
    const columns = [
      'id',
      'status',
      'channel',
      'budget',
      'startsAt',
      'spent',
      'sent',
    ] as const;
    const cell = (value: unknown) =>
      `"${(typeof value === 'object' ? JSON.stringify(value) : String(value ?? '')).replaceAll('"', '""')}"`;
    const rows = this.marketingCampaigns()
      .filter(({ id }) => this.chosen().has(id))
      .map((one) => columns.map((column) => cell(one[column])).join(','));
    this.csv.set([columns.join(','), ...rows].join('\n'));
  }
}
