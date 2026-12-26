import { Component, input } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { Rental } from '@marketplace/entities/rental/model';

/** What people look for in a rental. `<core-kind-highlight>` styles it. */
@Component({
  selector: 'entity-rental-highlight',
  imports: [DatePipe, MoneyPipe, TextPipe],
  templateUrl: './rental-highlight.html',
})
export class RentalHighlight {
  readonly rental = input.required<Rental>();
}
