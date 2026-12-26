import { Component, computed, inject, input, output } from '@angular/core';
import { isFilterSet } from '@marketplace/core/catalog/util';
import { MarketStore } from '@marketplace/core/configuration/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { SaveSearch } from '@marketplace/core/search/ui';
import { SearchQuery } from '@marketplace/core/search/util';
import { Button } from '@marketplace/design-system/button';
import { Chip, ChipGroup } from '@marketplace/design-system/chip';
import { Icon } from '@marketplace/design-system/icon';
import { Listing } from '@marketplace/entities/listing/model';
import { ListingMinimalCard } from '@marketplace/entities/listing/ui';
import { NoResultsOptions } from '../no-results-options';

const sentence = (name: string) => `${name[0].toUpperCase()}${name.slice(1)}`;

/** What somebody asked for, piece by piece, to take away what is too much. */
@Component({
  selector: 'search-no-results-view',
  imports: [
    Button,
    Chip,
    ChipGroup,
    Icon,
    ListingMinimalCard,
    SaveSearch,
    TextPipe,
  ],
  templateUrl: './no-results-view.html',
  styles: `
    ul {
      margin: 0;
      padding: 0;
      list-style: none;
    }
    .box {
      display: grid;
      justify-items: center;
      gap: calc(var(--space) * 4);
      padding: calc(var(--space) * 12) calc(var(--space) * 4);
      text-align: center;
    }
    h2,
    p {
      margin: 0;
    }
    h2 {
      font: 600 1.5rem / 1.3 var(--font-heading);
    }
    p {
      max-inline-size: 46ch;
      color: var(--color-text-muted);
    }
    h3 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.25rem / 1.3 var(--font-heading);
    }
    ul {
      display: grid;
      grid-template-columns: repeat(
        auto-fit,
        minmax(min(calc(50% - var(--space) * 2), 12rem), 1fr)
      );
      gap: calc(var(--space) * 4);
    }
  `,
})
export class NoResultsView {
  readonly options = input.required<NoResultsOptions>();
  readonly query = input.required<SearchQuery>();
  /** The same in one line, to keep it. */
  readonly asked = input.required<string>();
  readonly listings = input.required<readonly Listing[]>();
  readonly cleared = output<string>();
  readonly restarted = output<void>();

  private readonly catalog = inject(MarketStore).configuration().catalog;
  protected readonly names = computed(() =>
    Object.entries(this.query().filters)
      .filter(([, value]) => isFilterSet(value))
      .map(([name]) => name),
  );

  protected labelOf(name: string): string {
    const attributes = Object.values(this.catalog).flatMap(
      (type) => type.attributes,
    );
    return (
      attributes.find((attribute) => attribute.name === name)?.label ??
      sentence(name)
    );
  }
}
