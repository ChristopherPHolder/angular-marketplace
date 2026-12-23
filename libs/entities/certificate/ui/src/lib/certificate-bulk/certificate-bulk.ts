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
  CERTIFICATE_STATUSES,
  Certificate,
  nextCertificateStatuses,
} from '@marketplace/entities/certificate/model';

import { CertificateLabel } from '../certificate-label/certificate-label';
import { CertificateTitlePipe } from '../certificate-title-pipe';

/** Tick several certificates to take them out as a table or move them on together. */
@Component({
  selector: 'entity-certificate-bulk',
  imports: [CertificateLabel, CertificateTitlePipe, NumberPipe, TextPipe],
  templateUrl: './certificate-bulk.html',
  styleUrl: './certificate-bulk.scss',
})
export class CertificateBulk {
  readonly certificates = input.required<readonly Certificate[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();
  /** Whether the page can move them on. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly moved = output<{
    readonly ids: readonly string[];
    readonly status: Certificate['status'];
  }>();

  protected readonly chosen = signal<ReadonlySet<string>>(new Set());
  protected readonly csv = signal('');
  /** What every chosen one may become. */
  protected readonly steps = computed(() => {
    const picked = this.certificates().filter(({ id }) =>
      this.chosen().has(id),
    );
    return CERTIFICATE_STATUSES.filter(
      ({ value }) =>
        picked.length > 0 &&
        picked.every((one) => nextCertificateStatuses(one).includes(value)),
    );
  });

  protected move(status: Certificate['status']): void {
    this.moved.emit({ ids: [...this.chosen()], status });
    this.none();
  }

  protected tick(id: string): void {
    const next = new Set(this.chosen());
    if (!next.delete(id)) next.add(id);
    this.chosen.set(next);
  }

  protected all(): void {
    this.chosen.set(new Set(this.certificates().map(({ id }) => id)));
  }

  protected none(): void {
    this.chosen.set(new Set());
    this.csv.set('');
  }

  protected exportChosen(): void {
    const columns = [
      'id',
      'status',
      'kind',
      'issuedAt',
      'expiresAt',
      'title',
      'holder',
    ] as const;
    const cell = (value: unknown) =>
      `"${(typeof value === 'object' ? JSON.stringify(value) : String(value ?? '')).replaceAll('"', '""')}"`;
    const rows = this.certificates()
      .filter(({ id }) => this.chosen().has(id))
      .map((one) => columns.map((column) => cell(one[column])).join(','));
    this.csv.set([columns.join(','), ...rows].join('\n'));
  }
}
