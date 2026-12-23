import { Component, booleanAttribute, input, signal } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import { ApiRequest } from '@marketplace/entities/api-request/model';

import { ApiRequestTitlePipe } from '../api-request-title-pipe';

/** Tick several requests to take them out as a table. */
@Component({
  selector: 'entity-api-request-bulk',
  imports: [ApiRequestTitlePipe, NumberPipe, TextPipe],
  templateUrl: './api-request-bulk.html',
  styleUrl: './api-request-bulk.scss',
})
export class ApiRequestBulk {
  readonly apiRequests = input.required<readonly ApiRequest[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();
  /** Whether the page can move them on. */
  readonly editable = input(false, { transform: booleanAttribute });

  protected readonly chosen = signal<ReadonlySet<string>>(new Set());
  protected readonly csv = signal('');

  protected tick(id: string): void {
    const next = new Set(this.chosen());
    if (!next.delete(id)) next.add(id);
    this.chosen.set(next);
  }

  protected all(): void {
    this.chosen.set(new Set(this.apiRequests().map(({ id }) => id)));
  }

  protected none(): void {
    this.chosen.set(new Set());
    this.csv.set('');
  }

  protected exportChosen(): void {
    const columns = [
      'id',
      'method',
      'statusCode',
      'at',
      'milliseconds',
      'path',
    ] as const;
    const cell = (value: unknown) =>
      `"${(typeof value === 'object' ? JSON.stringify(value) : String(value ?? '')).replaceAll('"', '""')}"`;
    const rows = this.apiRequests()
      .filter(({ id }) => this.chosen().has(id))
      .map((one) => columns.map((column) => cell(one[column])).join(','));
    this.csv.set([columns.join(','), ...rows].join('\n'));
  }
}
