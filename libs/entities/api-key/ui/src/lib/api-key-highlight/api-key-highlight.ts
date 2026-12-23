import { Component, input } from '@angular/core';

import { Badge } from '@marketplace/design-system/badge';
import { ApiKey } from '@marketplace/entities/api-key/model';

/** What people look for in an api key. Every larger view has it in it. */
@Component({
  selector: 'entity-api-key-highlight',
  imports: [Badge],
  templateUrl: './api-key-highlight.html',
  styleUrl: './api-key-highlight.scss',
})
export class ApiKeyHighlight {
  readonly apiKey = input.required<ApiKey>();
}
