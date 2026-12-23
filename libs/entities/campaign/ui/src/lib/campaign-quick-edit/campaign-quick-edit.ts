import {
  Component,
  computed,
  input,
  linkedSignal,
  output,
} from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import {
  CAMPAIGN_GOAL_OPTIONS,
  CAMPAIGN_PLACEMENT_OPTIONS,
  Campaign,
} from '@marketplace/entities/campaign/model';

/** The few things about one campaign that change often, without its whole form. */
@Component({
  selector: 'entity-campaign-quick-edit',
  imports: [NumberPipe, TextPipe],
  templateUrl: './campaign-quick-edit.html',
  styleUrl: './campaign-quick-edit.scss',
})
export class CampaignQuickEdit {
  readonly campaign = input.required<Campaign>();
  /** Only what was changed. */
  readonly saved = output<Partial<Campaign>>();

  private readonly start = computed(() => ({
    name: this.campaign().name ?? '',
    goal: this.campaign().goal ?? '',
    placement: this.campaign().placement ?? '',
    audience: this.campaign().audience ?? '',
    budget: this.campaign().budget?.amount ?? null,
    startsAt: (this.campaign().startsAt ?? '').slice(0, 10),
    endsAt: (this.campaign().endsAt ?? '').slice(0, 10),
  }));
  protected readonly draft = linkedSignal<Record<string, unknown>>(() => ({
    ...this.start(),
  }));
  protected readonly changed = computed(() => {
    const start: Record<string, unknown> = this.start();
    return Object.keys(start).filter((key) => this.draft()[key] !== start[key]);
  });
  protected readonly CAMPAIGN_GOAL_OPTIONS = CAMPAIGN_GOAL_OPTIONS;
  protected readonly CAMPAIGN_PLACEMENT_OPTIONS = CAMPAIGN_PLACEMENT_OPTIONS;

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
      goal: draft['goal'] as Campaign['goal'],
      placement: draft['placement'] as Campaign['placement'],
      audience: String(draft['audience']),
      budget: {
        amount: Number(draft['budget']),
        currency: this.campaign().budget?.currency ?? 'EUR',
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
