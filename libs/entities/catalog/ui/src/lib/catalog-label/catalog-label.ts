import { Component, computed, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import {
  CATALOG_STATUSES,
  Catalog,
  catalogOption,
} from '@marketplace/entities/catalog/model';

/** Where it stands, in a word and a color: draft, published, archived. */
@Component({
  selector: 'entity-catalog-label',
  imports: [Badge, TextPipe],
  templateUrl: './catalog-label.html',
  styleUrl: './catalog-label.scss',
})
export class CatalogLabel {
  readonly catalog = input.required<Catalog>();

  protected readonly status = computed(() =>
    catalogOption(CATALOG_STATUSES, this.catalog().status),
  );
}
