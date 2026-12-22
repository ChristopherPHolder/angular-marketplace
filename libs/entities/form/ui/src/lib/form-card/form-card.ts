import { Component, input } from '@angular/core';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { Card, CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import { Form } from '@marketplace/entities/form/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { FormHighlight } from '../form-highlight/form-highlight';
import { FormLabel } from '../form-label/form-label';
import { FormTitlePipe } from '../form-title-pipe';

/** Form for a grid or a page. The slot `actions` is for buttons. */
@Component({
  selector: 'entity-form-card',
  imports: [
    Card,
    CardLink,
    DatePipe,
    FormHighlight,
    FormLabel,
    FormTitlePipe,
    Icon,
    MarketLink,
    TextPipe,
  ],
  templateUrl: './form-card.html',
  styleUrl: './form-card.scss',
})
export class FormCard {
  readonly form = input.required<Form>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();
}
