import { Component, input } from '@angular/core';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { Icon } from '@marketplace/design-system/icon';
import { Rating } from '@marketplace/design-system/rating';
import { Case } from '@marketplace/entities/case/model';

/** What people look for in a case. `<core-kind-highlight>` styles it. */
@Component({
  selector: 'entity-case-highlight',
  imports: [DatePipe, Icon, Rating, TextPipe],
  templateUrl: './case-highlight.html',
})
export class CaseHighlight {
  readonly case = input.required<Case>();
}
