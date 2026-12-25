import { Component, input } from '@angular/core';
import { NumberPipe } from '@marketplace/core/localization/ui';

import { ApiRequest } from '@marketplace/entities/api-request/model';

/** What people look for in a request. `<core-kind-highlight>` styles it. */
@Component({
  selector: 'entity-api-request-highlight',
  imports: [NumberPipe],
  templateUrl: './api-request-highlight.html',
})
export class ApiRequestHighlight {
  readonly apiRequest = input.required<ApiRequest>();
}
