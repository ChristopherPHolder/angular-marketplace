import { Component, input } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import { Catalog } from '@marketplace/entities/catalog/model';

/** What people look for in a catalog. Every larger view has it in it. */
@Component({
  selector: 'entity-catalog-highlight',
  imports: [NumberPipe, TextPipe],
  templateUrl: './catalog-highlight.html',
  styleUrl: './catalog-highlight.scss',
})
export class CatalogHighlight {
  readonly catalog = input.required<Catalog>();
}
