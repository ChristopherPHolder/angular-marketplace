import {
  Component,
  computed,
  input,
  linkedSignal,
  output,
} from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import {
  ASSET_CONDITION_OPTIONS,
  ASSET_KIND_OPTIONS,
  Asset,
} from '@marketplace/entities/asset/model';

/** The few things about one thing to lend that change often, without its whole form. */
@Component({
  selector: 'entity-asset-quick-edit',
  imports: [NumberPipe, TextPipe],
  templateUrl: './asset-quick-edit.html',
  styleUrl: './asset-quick-edit.scss',
})
export class AssetQuickEdit {
  readonly asset = input.required<Asset>();
  /** Only what was changed. */
  readonly saved = output<Partial<Asset>>();

  private readonly start = computed(() => ({
    name: this.asset().name ?? '',
    tag: this.asset().tag ?? '',
    kind: this.asset().kind ?? '',
    dayRate: this.asset().dayRate?.amount ?? null,
    deposit: this.asset().deposit?.amount ?? null,
    condition: this.asset().condition ?? '',
    serviceDueAt: (this.asset().serviceDueAt ?? '').slice(0, 10),
  }));
  protected readonly draft = linkedSignal<Record<string, unknown>>(() => ({
    ...this.start(),
  }));
  protected readonly changed = computed(() => {
    const start: Record<string, unknown> = this.start();
    return Object.keys(start).filter((key) => this.draft()[key] !== start[key]);
  });
  protected readonly ASSET_KIND_OPTIONS = ASSET_KIND_OPTIONS;
  protected readonly ASSET_CONDITION_OPTIONS = ASSET_CONDITION_OPTIONS;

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
      tag: String(draft['tag']),
      kind: draft['kind'] as Asset['kind'],
      dayRate: {
        amount: Number(draft['dayRate']),
        currency: this.asset().dayRate?.currency ?? 'EUR',
      },
      deposit: {
        amount: Number(draft['deposit']),
        currency: this.asset().deposit?.currency ?? 'EUR',
      },
      condition: draft['condition'] as Asset['condition'],
      serviceDueAt: String(draft['serviceDueAt']),
    };
    const changed = this.changed();
    this.saved.emit(
      Object.fromEntries(
        Object.entries(all).filter(([key]) => changed.includes(key)),
      ),
    );
  }
}
