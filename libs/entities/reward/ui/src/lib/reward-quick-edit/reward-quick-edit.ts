import {
  Component,
  computed,
  input,
  linkedSignal,
  output,
} from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import {
  REWARD_KIND_OPTIONS,
  Reward,
} from '@marketplace/entities/reward/model';

/** The few things about one reward that change often, without its whole form. */
@Component({
  selector: 'entity-reward-quick-edit',
  imports: [NumberPipe, TextPipe],
  templateUrl: './reward-quick-edit.html',
  styleUrl: './reward-quick-edit.scss',
})
export class RewardQuickEdit {
  readonly reward = input.required<Reward>();
  /** Only what was changed. */
  readonly saved = output<Partial<Reward>>();

  private readonly start = computed(() => ({
    title: this.reward().title ?? '',
    description: this.reward().description ?? '',
    points: this.reward().points ?? null,
    kind: this.reward().kind ?? '',
    stock: this.reward().stock ?? null,
    endsAt: (this.reward().endsAt ?? '').slice(0, 10),
  }));
  protected readonly draft = linkedSignal<Record<string, unknown>>(() => ({
    ...this.start(),
  }));
  protected readonly changed = computed(() => {
    const start: Record<string, unknown> = this.start();
    return Object.keys(start).filter((key) => this.draft()[key] !== start[key]);
  });
  protected readonly REWARD_KIND_OPTIONS = REWARD_KIND_OPTIONS;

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
      title: String(draft['title']),
      description: String(draft['description']),
      points: Number(draft['points']),
      kind: draft['kind'] as Reward['kind'],
      stock: Number(draft['stock']),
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
