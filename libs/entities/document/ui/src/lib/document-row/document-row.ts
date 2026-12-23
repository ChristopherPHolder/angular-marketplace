import { Component, computed, input } from '@angular/core';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import { CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import {
  DOCUMENT_KIND_OPTIONS,
  DOCUMENT_VISIBILITY_OPTIONS,
  Document,
  documentOption,
} from '@marketplace/entities/document/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { DocumentLabel } from '../document-label/document-label';
import { DocumentTitlePipe } from '../document-title-pipe';

/** One line in a list. Facts leave from the right when there is less room. */
@Component({
  selector: 'entity-document-row',
  imports: [
    Badge,
    CardLink,
    DatePipe,
    DocumentLabel,
    DocumentTitlePipe,
    Icon,
    MarketLink,
    TextPipe,
  ],
  templateUrl: './document-row.html',
  styleUrl: './document-row.scss',
})
export class DocumentRow {
  readonly document = input.required<Document>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();

  protected readonly kindOption = computed(() =>
    documentOption(DOCUMENT_KIND_OPTIONS, this.document().kind),
  );
  protected readonly visibilityOption = computed(() =>
    documentOption(
      DOCUMENT_VISIBILITY_OPTIONS,
      this.document().visibility ?? DOCUMENT_VISIBILITY_OPTIONS[0].value,
    ),
  );
}
