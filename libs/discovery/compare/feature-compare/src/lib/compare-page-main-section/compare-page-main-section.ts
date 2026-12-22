import { Component, computed, input, output } from '@angular/core';
import { MoneyPipe, TextPipe } from '@marketplace/core/localization/ui';
import { Button } from '@marketplace/design-system/button';
import { Table, TableContainer } from '@marketplace/design-system/table';
import { Listing } from '@marketplace/entities/listing/model';
import { ListingTile } from '@marketplace/entities/listing/ui';

interface Line {
  readonly label: string;
  readonly values: readonly string[];
}

/** `fuelType` reads as `Fuel type`. */
const inWords = (name: string) => {
  const words = name.replace(/([A-Z])/g, ' $1').toLowerCase();
  return words[0].toUpperCase() + words.slice(1);
};
const said = (value: unknown): string => {
  if (value === undefined || value === null) return '–';
  if (typeof value === 'boolean') return value ? 'Yes' : 'No';
  if (Array.isArray(value)) return value.map(said).join(', ');
  return typeof value === 'object'
    ? Object.values(value).join(' ')
    : String(value);
};

/** One column for each listing, one line for each thing to look at. */
@Component({
  selector: 'discovery-compare-page-main-section',
  imports: [Button, ListingTile, MoneyPipe, Table, TableContainer, TextPipe],
  templateUrl: './compare-page-main-section.html',
  styles: `
    thead th {
      min-inline-size: 12rem;
      vertical-align: top;
      white-space: normal;
    }
    tbody th {
      position: sticky;
      inset-inline-start: 0;
      background: var(--color-surface);
      text-align: start;
    }
    .hidden {
      position: absolute;
      clip-path: inset(50%);
    }
  `,
})
export class ComparePageMainSection {
  readonly listings = input.required<readonly Listing[]>();
  readonly onlyDifferences = input(false);
  readonly letGo = output<string>();

  protected readonly lines = computed((): readonly Line[] => {
    const listings = this.listings();
    const names = new Set(
      listings.flatMap(({ attributes }) => Object.keys(attributes)),
    );
    const all: readonly Line[] = [
      {
        label: 'Sold by',
        values: listings.map(({ sellerName }) => sellerName),
      },
      { label: 'Where', values: listings.map(({ location }) => location.city) },
      ...[...names].map((name) => ({
        label: inWords(name),
        values: listings.map(({ attributes }) => said(attributes[name])),
      })),
    ];
    return this.onlyDifferences()
      ? all.filter(({ values }) => new Set(values).size > 1)
      : all;
  });
}
