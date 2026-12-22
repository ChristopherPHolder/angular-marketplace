import { Component, input } from '@angular/core';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { Icon } from '@marketplace/design-system/icon';
import { Rating } from '@marketplace/design-system/rating';
import { Case } from '@marketplace/entities/case/model';

/** What people look for in a case. Cards, headers and hover cards share it. */
@Component({
  selector: 'entity-case-highlight',
  imports: [DatePipe, Icon, Rating, TextPipe],
  templateUrl: './case-highlight.html',
  styleUrl: './case-highlight.scss',
})
export class CaseHighlight {
  readonly case = input.required<Case>();
}
