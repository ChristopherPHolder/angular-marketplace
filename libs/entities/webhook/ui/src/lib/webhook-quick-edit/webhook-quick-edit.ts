import {
  Component,
  computed,
  input,
  linkedSignal,
  output,
} from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import { Webhook } from '@marketplace/entities/webhook/model';

/** The few things about one webhook that change often, without its whole form. */
@Component({
  selector: 'entity-webhook-quick-edit',
  imports: [NumberPipe, TextPipe],
  templateUrl: './webhook-quick-edit.html',
  styleUrl: './webhook-quick-edit.scss',
})
export class WebhookQuickEdit {
  readonly webhook = input.required<Webhook>();
  /** Only what was changed. */
  readonly saved = output<Partial<Webhook>>();

  private readonly start = computed(() => ({
    name: this.webhook().name ?? '',
    address: this.webhook().address ?? '',
  }));
  protected readonly draft = linkedSignal<Record<string, unknown>>(() => ({
    ...this.start(),
  }));
  protected readonly changed = computed(() => {
    const start: Record<string, unknown> = this.start();
    return Object.keys(start).filter((key) => this.draft()[key] !== start[key]);
  });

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
      address: String(draft['address']),
    };
    const changed = this.changed();
    this.saved.emit(
      Object.fromEntries(
        Object.entries(all).filter(([key]) => changed.includes(key)),
      ),
    );
  }
}
