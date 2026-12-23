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
  COMPANY_STATUSES,
  Company,
  nextCompanyStatuses,
} from '@marketplace/entities/company/model';

import { CompanyLabel } from '../company-label/company-label';
import { CompanyTitlePipe } from '../company-title-pipe';

/** Tick several companies to take them out as a table or move them on together. */
@Component({
  selector: 'entity-company-bulk',
  imports: [CompanyLabel, CompanyTitlePipe, NumberPipe, TextPipe],
  templateUrl: './company-bulk.html',
  styleUrl: './company-bulk.scss',
})
export class CompanyBulk {
  readonly companies = input.required<readonly Company[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();
  /** Whether the page can move them on. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly moved = output<{
    readonly ids: readonly string[];
    readonly status: Company['status'];
  }>();

  protected readonly chosen = signal<ReadonlySet<string>>(new Set());
  protected readonly csv = signal('');
  /** What every chosen one may become. */
  protected readonly steps = computed(() => {
    const picked = this.companies().filter(({ id }) => this.chosen().has(id));
    return COMPANY_STATUSES.filter(
      ({ value }) =>
        picked.length > 0 &&
        picked.every((one) => nextCompanyStatuses(one).includes(value)),
    );
  });

  protected move(status: Company['status']): void {
    this.moved.emit({ ids: [...this.chosen()], status });
    this.none();
  }

  protected tick(id: string): void {
    const next = new Set(this.chosen());
    if (!next.delete(id)) next.add(id);
    this.chosen.set(next);
  }

  protected all(): void {
    this.chosen.set(new Set(this.companies().map(({ id }) => id)));
  }

  protected none(): void {
    this.chosen.set(new Set());
    this.csv.set('');
  }

  protected exportChosen(): void {
    const columns = [
      'id',
      'status',
      'industry',
      'since',
      'name',
      'number',
      'taxNumber',
    ] as const;
    const cell = (value: unknown) =>
      `"${(typeof value === 'object' ? JSON.stringify(value) : String(value ?? '')).replaceAll('"', '""')}"`;
    const rows = this.companies()
      .filter(({ id }) => this.chosen().has(id))
      .map((one) => columns.map((column) => cell(one[column])).join(','));
    this.csv.set([columns.join(','), ...rows].join('\n'));
  }
}
