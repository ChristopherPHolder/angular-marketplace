import { Component, computed, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import {
  API_KEY_STATUSES,
  ApiKey,
  apiKeyOption,
} from '@marketplace/entities/api-key/model';

/** Where it stands, in a word and a color: active, revoked. */
@Component({
  selector: 'entity-api-key-label',
  imports: [Badge, TextPipe],
  templateUrl: './api-key-label.html',
  styleUrl: './api-key-label.scss',
})
export class ApiKeyLabel {
  readonly apiKey = input.required<ApiKey>();

  protected readonly status = computed(() =>
    apiKeyOption(API_KEY_STATUSES, this.apiKey().status),
  );
}
