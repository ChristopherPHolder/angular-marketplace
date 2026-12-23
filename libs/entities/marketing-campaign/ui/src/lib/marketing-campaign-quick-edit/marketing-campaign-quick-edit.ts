import {
  Component,
  computed,
  input,
  linkedSignal,
  output,
} from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import {
  MARKETING_CAMPAIGN_CHANNEL_OPTIONS,
  MarketingCampaign,
} from '@marketplace/entities/marketing-campaign/model';

/** The few things about one marketing campaign that change often, without its whole form. */
@Component({
  selector: 'entity-marketing-campaign-quick-edit',
  imports: [NumberPipe, TextPipe],
  templateUrl: './marketing-campaign-quick-edit.html',
  styleUrl: './marketing-campaign-quick-edit.scss',
})
export class MarketingCampaignQuickEdit {
  readonly marketingCampaign = input.required<MarketingCampaign>();
  /** Only what was changed. */
  readonly saved = output<Partial<MarketingCampaign>>();

  private readonly start = computed(() => ({
    name: this.marketingCampaign().name ?? '',
    channel: this.marketingCampaign().channel ?? '',
    subject: this.marketingCampaign().subject ?? '',
    message: this.marketingCampaign().message ?? '',
    audience: this.marketingCampaign().audience ?? '',
    budget: this.marketingCampaign().budget?.amount ?? null,
    startsAt: (this.marketingCampaign().startsAt ?? '').slice(0, 10),
    endsAt: (this.marketingCampaign().endsAt ?? '').slice(0, 10),
  }));
  protected readonly draft = linkedSignal<Record<string, unknown>>(() => ({
    ...this.start(),
  }));
  protected readonly changed = computed(() => {
    const start: Record<string, unknown> = this.start();
    return Object.keys(start).filter((key) => this.draft()[key] !== start[key]);
  });
  protected readonly MARKETING_CAMPAIGN_CHANNEL_OPTIONS =
    MARKETING_CAMPAIGN_CHANNEL_OPTIONS;

  protected set(field: string, value: unknown): void {
    this.draft.update((draft) => ({ ...draft, [field]: value }));
  }

  protected reset(): void {
    this.draft.set({ ...this.start() });
  }

  protected save(event: Event): void {
    event.preventDefault();
    const draft = this.draft();
    const all = {
      name: String(draft['name']),
      channel: draft['channel'] as MarketingCampaign['channel'],
      subject: String(draft['subject']),
      message: String(draft['message']),
      audience: String(draft['audience']),
      budget: {
        amount: Number(draft['budget']),
        currency: this.marketingCampaign().budget?.currency ?? 'EUR',
      },
      startsAt: String(draft['startsAt']),
      endsAt: String(draft['endsAt']),
    };
    const changed = this.changed();
    this.saved.emit(
      Object.fromEntries(
        Object.entries(all).filter(([key]) => changed.includes(key)),
      ),
    );
  }
}
