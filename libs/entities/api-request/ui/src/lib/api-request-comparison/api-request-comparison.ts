import { Component, computed, input, signal } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  API_REQUEST_METHOD_OPTIONS,
  ApiRequest,
} from '@marketplace/entities/api-request/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { ApiRequestTitlePipe } from '../api-request-title-pipe';

/** Up to four requests next to each other, with what differs and what is highest. */
@Component({
  selector: 'entity-api-request-comparison',
  imports: [ApiRequestTitlePipe, DatePipe, MarketLink, NumberPipe, TextPipe],
  templateUrl: './api-request-comparison.html',
  styleUrl: './api-request-comparison.scss',
})
export class ApiRequestComparison {
  readonly apiRequests = input.required<readonly ApiRequest[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  private readonly choice = signal<readonly string[] | undefined>(undefined);
  protected readonly picked = computed(
    () =>
      this.choice() ??
      this.apiRequests()
        .slice(0, 2)
        .map(({ id }) => id),
  );
  protected readonly compared = computed(() =>
    this.apiRequests().filter(({ id }) => this.picked().includes(id)),
  );
  protected readonly onlyDifferent = signal(false);
  protected readonly highest = computed(() => ({
    statusCode: [...this.compared()].sort(
      (a, b) => (b.statusCode ?? 0) - (a.statusCode ?? 0),
    )[0]?.id,
    milliseconds: [...this.compared()].sort(
      (a, b) => (b.milliseconds ?? 0) - (a.milliseconds ?? 0),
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

  protected differs(field: keyof ApiRequest): boolean {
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
  protected readonly API_REQUEST_METHOD_OPTIONS = API_REQUEST_METHOD_OPTIONS;
}
