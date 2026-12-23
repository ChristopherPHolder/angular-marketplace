import { Component, computed, input, linkedSignal } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import {
  CATALOG_STATUSES,
  Catalog,
  nextCatalogStatuses,
} from '@marketplace/entities/catalog/model';

/** Every status one catalog can have, where it is now and what may come next. */
@Component({
  selector: 'entity-catalog-flow',
  imports: [TextPipe],
  templateUrl: './catalog-flow.html',
  styleUrl: './catalog-flow.scss',
})
export class CatalogFlow {
  readonly catalog = input.required<Catalog>();

  protected readonly looking = linkedSignal(() => this.catalog().status);
  protected readonly steps = computed(() => {
    const next = nextCatalogStatuses(this.catalog());
    return CATALOG_STATUSES.map((status) => ({
      ...status,
      isCurrent: status.value === this.catalog().status,
      isNext: next.includes(status.value),
    }));
  });
  protected readonly after = computed(() => {
    const next = nextCatalogStatuses({
      ...this.catalog(),
      status: this.looking(),
    });
    return CATALOG_STATUSES.filter(({ value }) => next.includes(value));
  });
}
