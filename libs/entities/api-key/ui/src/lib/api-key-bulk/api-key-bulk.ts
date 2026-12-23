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
  API_KEY_STATUSES,
  ApiKey,
  nextApiKeyStatuses,
} from '@marketplace/entities/api-key/model';

import { ApiKeyLabel } from '../api-key-label/api-key-label';
import { ApiKeyTitlePipe } from '../api-key-title-pipe';

/** Tick several aPI keys to take them out as a table or move them on together. */
@Component({
  selector: 'entity-api-key-bulk',
  imports: [ApiKeyLabel, ApiKeyTitlePipe, NumberPipe, TextPipe],
  templateUrl: './api-key-bulk.html',
  styleUrl: './api-key-bulk.scss',
})
export class ApiKeyBulk {
  readonly apiKeys = input.required<readonly ApiKey[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();
  /** Whether the page can move them on. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly moved = output<{
    readonly ids: readonly string[];
    readonly status: ApiKey['status'];
  }>();

  protected readonly chosen = signal<ReadonlySet<string>>(new Set());
  protected readonly csv = signal('');
  /** What every chosen one may become. */
  protected readonly steps = computed(() => {
    const picked = this.apiKeys().filter(({ id }) => this.chosen().has(id));
    return API_KEY_STATUSES.filter(
      ({ value }) =>
        picked.length > 0 &&
        picked.every((one) => nextApiKeyStatuses(one).includes(value)),
    );
  });

  protected move(status: ApiKey['status']): void {
    this.moved.emit({ ids: [...this.chosen()], status });
    this.none();
  }

  protected tick(id: string): void {
    const next = new Set(this.chosen());
    if (!next.delete(id)) next.add(id);
    this.chosen.set(next);
  }

  protected all(): void {
    this.chosen.set(new Set(this.apiKeys().map(({ id }) => id)));
  }

  protected none(): void {
    this.chosen.set(new Set());
    this.csv.set('');
  }

  protected exportChosen(): void {
    const columns = [
      'id',
      'status',
      'mode',
      'requestsPerMinute',
      'expiresAt',
      'requests',
      'createdAt',
    ] as const;
    const cell = (value: unknown) =>
      `"${(typeof value === 'object' ? JSON.stringify(value) : String(value ?? '')).replaceAll('"', '""')}"`;
    const rows = this.apiKeys()
      .filter(({ id }) => this.chosen().has(id))
      .map((one) => columns.map((column) => cell(one[column])).join(','));
    this.csv.set([columns.join(','), ...rows].join('\n'));
  }
}
