import { Component, input } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import { Catalog } from '@marketplace/entities/catalog/model';

/** What people look for in a catalog. `<core-kind-highlight>` styles it. */
@Component({
  selector: 'entity-catalog-highlight',
  imports: [NumberPipe, TextPipe],
  templateUrl: './catalog-highlight.html',
})
export class CatalogHighlight {
  readonly catalog = input.required<Catalog>();
}
