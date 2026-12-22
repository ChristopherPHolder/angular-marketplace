import { Component, input } from '@angular/core';
import { NumberPipe } from '@marketplace/core/localization/ui';

import { ApiRequest } from '@marketplace/entities/api-request/model';

/** What people look for in a request. Every larger view has it in it. */
@Component({
  selector: 'entity-api-request-highlight',
  imports: [NumberPipe],
  templateUrl: './api-request-highlight.html',
  styleUrl: './api-request-highlight.scss',
})
export class ApiRequestHighlight {
  readonly apiRequest = input.required<ApiRequest>();
}
