import { Component, computed, input, signal } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import { Supplier } from '@marketplace/entities/supplier/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { SupplierTitlePipe } from '../supplier-title-pipe';

/** The suppliers by their logo, large enough to recognise. */
@Component({
  selector: 'entity-supplier-wall',
  imports: [MarketLink, NumberPipe, SupplierTitlePipe, TextPipe],
  templateUrl: './supplier-wall.html',
  styleUrl: './supplier-wall.scss',
})
export class SupplierWall {
  readonly suppliers = input.required<readonly Supplier[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly isLarge = signal(false);
  protected readonly pictured = computed(() =>
    this.suppliers().filter((one) => one.logo),
  );
  protected readonly without = computed(
    () => this.suppliers().length - this.pictured().length,
  );
}
