import { Component, input } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { Cover } from '@marketplace/entities/cover/model';

/** What people look for in a cover. `<core-kind-highlight>` styles it. */
@Component({
  selector: 'entity-cover-highlight',
  imports: [DatePipe, MoneyPipe, TextPipe],
  templateUrl: './cover-highlight.html',
})
export class CoverHighlight {
  readonly cover = input.required<Cover>();
}
