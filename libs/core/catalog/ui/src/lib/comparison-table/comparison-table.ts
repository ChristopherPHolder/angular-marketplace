import { Component, computed, input, model } from '@angular/core';
import {
  AttributeValues,
  compareListings,
  hasValue,
} from '@marketplace/core/catalog/util';
import { ListingType } from '@marketplace/core/configuration/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Field } from '../field/field';

export interface ComparedListing {
  readonly id: string;
  readonly title: string;
  readonly values: AttributeValues;
}

/** Listings of the same type side by side, one attribute per row. */
@Component({
  selector: 'core-comparison-table',
  imports: [Field, TextPipe],
  templateUrl: './comparison-table.html',
  styleUrl: './comparison-table.scss',
})
export class ComparisonTable {
  readonly type = input.required<ListingType>();
  readonly listings = input.required<readonly ComparedListing[]>();
  readonly onlyDifferences = model(false);

  protected readonly hasValue = hasValue;
  protected readonly rows = computed(() =>
    compareListings(
      this.type(),
      this.listings().map(({ values }) => values),
    ).filter(({ differs }) => differs || !this.onlyDifferences()),
  );
}
