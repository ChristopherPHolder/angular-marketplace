import { Component, input } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { Cover } from '@marketplace/entities/cover/model';

/** What people look for in a cover. Every larger view has it in it. */
@Component({
  selector: 'entity-cover-highlight',
  imports: [DatePipe, MoneyPipe, TextPipe],
  templateUrl: './cover-highlight.html',
  styleUrl: './cover-highlight.scss',
})
export class CoverHighlight {
  readonly cover = input.required<Cover>();
}
