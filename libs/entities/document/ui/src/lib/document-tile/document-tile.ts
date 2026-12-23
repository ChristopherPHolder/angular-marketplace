import { Component, computed, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import { CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import {
  DOCUMENT_KIND_OPTIONS,
  Document,
  documentOption,
} from '@marketplace/entities/document/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { DocumentTitlePipe } from '../document-title-pipe';

/** A small square for a shelf or a dashboard: what it is and one number. */
@Component({
  selector: 'entity-document-tile',
  imports: [Badge, CardLink, DocumentTitlePipe, Icon, MarketLink, TextPipe],
  templateUrl: './document-tile.html',
  styleUrl: './document-tile.scss',
})
export class DocumentTile {
  readonly document = input.required<Document>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();

  protected readonly kindOption = computed(() =>
    documentOption(DOCUMENT_KIND_OPTIONS, this.document().kind),
  );
}
