import { Component, booleanAttribute, input, signal } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import { Address } from '@marketplace/entities/address/model';

import { AddressTitlePipe } from '../address-title-pipe';

/** Tick several addresses to take them out as a table. */
@Component({
  selector: 'entity-address-bulk',
  imports: [AddressTitlePipe, NumberPipe, TextPipe],
  templateUrl: './address-bulk.html',
  styleUrl: './address-bulk.scss',
})
export class AddressBulk {
  readonly addresses = input.required<readonly Address[]>();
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
    this.chosen.set(new Set(this.addresses().map(({ id }) => id)));
  }

  protected none(): void {
    this.chosen.set(new Set());
    this.csv.set('');
  }

  protected exportChosen(): void {
    const columns = [
      'id',
      'use',
      'preferred',
      'label',
      'recipient',
      'street',
    ] as const;
    const cell = (value: unknown) =>
      `"${(typeof value === 'object' ? JSON.stringify(value) : String(value ?? '')).replaceAll('"', '""')}"`;
    const rows = this.addresses()
      .filter(({ id }) => this.chosen().has(id))
      .map((one) => columns.map((column) => cell(one[column])).join(','));
    this.csv.set([columns.join(','), ...rows].join('\n'));
  }
}
