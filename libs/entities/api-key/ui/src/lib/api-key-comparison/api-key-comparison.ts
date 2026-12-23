import { Component, computed, input, signal } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  API_KEY_MODE_OPTIONS,
  ApiKey,
} from '@marketplace/entities/api-key/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { ApiKeyTitlePipe } from '../api-key-title-pipe';

/** Up to four aPI keys next to each other, with what differs and what is highest. */
@Component({
  selector: 'entity-api-key-comparison',
  imports: [ApiKeyTitlePipe, DatePipe, MarketLink, NumberPipe, TextPipe],
  templateUrl: './api-key-comparison.html',
  styleUrl: './api-key-comparison.scss',
})
export class ApiKeyComparison {
  readonly apiKeys = input.required<readonly ApiKey[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  private readonly choice = signal<readonly string[] | undefined>(undefined);
  protected readonly picked = computed(
    () =>
      this.choice() ??
      this.apiKeys()
        .slice(0, 2)
        .map(({ id }) => id),
  );
  protected readonly compared = computed(() =>
    this.apiKeys().filter(({ id }) => this.picked().includes(id)),
  );
  protected readonly onlyDifferent = signal(false);
  protected readonly highest = computed(() => ({
    requestsPerMinute: [...this.compared()].sort(
      (a, b) => (b.requestsPerMinute ?? 0) - (a.requestsPerMinute ?? 0),
    )[0]?.id,
    requests: [...this.compared()].sort(
      (a, b) => (b.requests ?? 0) - (a.requests ?? 0),
    )[0]?.id,
  }));

  protected pick(id: string): void {
    const picked = this.picked();
    this.choice.set(
      picked.includes(id)
        ? picked.filter((one) => one !== id)
        : [...picked, id],
    );
  }

  protected differs(field: keyof ApiKey): boolean {
    return (
      new Set(this.compared().map((one) => JSON.stringify(one[field]))).size > 1
    );
  }
  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly API_KEY_MODE_OPTIONS = API_KEY_MODE_OPTIONS;
}
