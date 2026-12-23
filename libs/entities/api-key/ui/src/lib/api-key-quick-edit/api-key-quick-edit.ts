import {
  Component,
  computed,
  input,
  linkedSignal,
  output,
} from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import {
  API_KEY_MODE_OPTIONS,
  ApiKey,
} from '@marketplace/entities/api-key/model';

/** The few things about one aPI key that change often, without its whole form. */
@Component({
  selector: 'entity-api-key-quick-edit',
  imports: [NumberPipe, TextPipe],
  templateUrl: './api-key-quick-edit.html',
  styleUrl: './api-key-quick-edit.scss',
})
export class ApiKeyQuickEdit {
  readonly apiKey = input.required<ApiKey>();
  /** Only what was changed. */
  readonly saved = output<Partial<ApiKey>>();

  private readonly start = computed(() => ({
    name: this.apiKey().name ?? '',
    mode: this.apiKey().mode ?? '',
    requestsPerMinute: this.apiKey().requestsPerMinute ?? null,
    expiresAt: (this.apiKey().expiresAt ?? '').slice(0, 10),
  }));
  protected readonly draft = linkedSignal<Record<string, unknown>>(() => ({
    ...this.start(),
  }));
  protected readonly changed = computed(() => {
    const start: Record<string, unknown> = this.start();
    return Object.keys(start).filter((key) => this.draft()[key] !== start[key]);
  });
  protected readonly API_KEY_MODE_OPTIONS = API_KEY_MODE_OPTIONS;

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
      mode: draft['mode'] as ApiKey['mode'],
      requestsPerMinute: Number(draft['requestsPerMinute']),
      expiresAt: String(draft['expiresAt']),
    };
    const changed = this.changed();
    this.saved.emit(
      Object.fromEntries(
        Object.entries(all).filter(([key]) => changed.includes(key)),
      ),
    );
  }
}
