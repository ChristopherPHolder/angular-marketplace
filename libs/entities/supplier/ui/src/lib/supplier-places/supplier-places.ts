import { Component, computed, input, signal } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import { Supplier } from '@marketplace/entities/supplier/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { SupplierTitlePipe } from '../supplier-title-pipe';

/** Suppliers gathered by city. */
@Component({
  selector: 'entity-supplier-places',
  imports: [MarketLink, NumberPipe, SupplierTitlePipe, TextPipe],
  templateUrl: './supplier-places.html',
  styleUrl: './supplier-places.scss',
})
export class SupplierPlaces {
  readonly suppliers = input.required<readonly Supplier[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly search = signal('');
  protected readonly places = computed(() => {
    const wanted = this.search().trim().toLowerCase();
    const groups = new Map<string, Supplier[]>();
    for (const one of this.suppliers()) {
      const name = one.city ?? '';
      groups.set(name, [...(groups.get(name) ?? []), one]);
    }
    return [...groups]
      .map(([name, all]) => ({ name, all }))
      .filter(({ name }) => name.toLowerCase().includes(wanted))
      .sort((a, b) => b.all.length - a.all.length);
  });
}
