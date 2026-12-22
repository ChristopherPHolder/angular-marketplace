import { Component, computed, input, output, signal } from '@angular/core';
import { FilterValues, isFilterSet } from '@marketplace/core/catalog/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import { Button } from '@marketplace/design-system/button';
import { Icon } from '@marketplace/design-system/icon';
import { FilterDraft } from '@marketplace/interactions/applying-filters';
import { DealsPageFilterFields } from '../deals-page-filter-fields/deals-page-filter-fields';

/**
 * What the catalog of the market lets people choose by. Where no template
 * folds them away on a phone, they do so themselves.
 */
@Component({
  selector: 'discovery-deals-page-filters',
  imports: [Badge, Button, DealsPageFilterFields, FilterDraft, Icon, TextPipe],
  templateUrl: './deals-page-filters.html',
  styles: `
    form {
      display: grid;
      gap: calc(var(--space) * 5);
    }
    .toggle {
      display: none;
    }
    .buttons {
      display: flex;
      flex-wrap: wrap;
      gap: calc(var(--space) * 2);
    }
    @media (width < 60rem) {
      :host-context([data-slot='filters']) .toggle {
        display: inline-flex;
      }
      :host-context([data-slot='filters']) form {
        margin-block-start: calc(var(--space) * 4);
        &:not(.open) {
          display: none;
        }
      }
    }
  `,
})
export class DealsPageFilters {
  readonly filters = input.required<FilterValues>();
  readonly filtersChange = output<FilterValues>();

  protected readonly isOpen = signal(false);
  protected readonly count = computed(
    () => Object.values(this.filters()).filter(isFilterSet).length,
  );
}
