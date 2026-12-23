import { Component, input } from '@angular/core';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';

import { Policy } from '@marketplace/entities/policy/model';

/** What people look for in a policy. Every larger view has it in it. */
@Component({
  selector: 'entity-policy-highlight',
  imports: [DatePipe, TextPipe],
  templateUrl: './policy-highlight.html',
  styleUrl: './policy-highlight.scss',
})
export class PolicyHighlight {
  readonly policy = input.required<Policy>();
}
