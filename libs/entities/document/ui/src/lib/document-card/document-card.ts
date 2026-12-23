import { Component, input } from '@angular/core';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { Card, CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import { Document } from '@marketplace/entities/document/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { DocumentHighlight } from '../document-highlight/document-highlight';
import { DocumentLabel } from '../document-label/document-label';
import { DocumentTitlePipe } from '../document-title-pipe';

/** Document for a grid or a page. The slot `actions` is for buttons. */
@Component({
  selector: 'entity-document-card',
  imports: [
    Card,
    CardLink,
    DatePipe,
    DocumentHighlight,
    DocumentLabel,
    DocumentTitlePipe,
    Icon,
    MarketLink,
    TextPipe,
  ],
  templateUrl: './document-card.html',
  styleUrl: './document-card.scss',
})
export class DocumentCard {
  readonly document = input.required<Document>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();
}
