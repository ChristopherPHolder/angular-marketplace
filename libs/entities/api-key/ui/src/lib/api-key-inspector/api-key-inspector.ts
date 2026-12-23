import {
  Component,
  booleanAttribute,
  input,
  output,
  signal,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import { ApiKey } from '@marketplace/entities/api-key/model';

import { ApiKeyDetailPanel } from '../api-key-detail-panel/api-key-detail-panel';
import { ApiKeyPrintSheet } from '../api-key-print-sheet/api-key-print-sheet';
import { ApiKeyQuickEdit } from '../api-key-quick-edit/api-key-quick-edit';
import { ApiKeyActivity } from '../api-key-activity/api-key-activity';
import { ApiKeyFlow } from '../api-key-flow/api-key-flow';

/** More ways to look at one aPI key. Nothing is open until somebody asks. */
@Component({
  selector: 'entity-api-key-inspector',
  imports: [
    ApiKeyActivity,
    ApiKeyDetailPanel,
    ApiKeyFlow,
    ApiKeyPrintSheet,
    ApiKeyQuickEdit,
    TextPipe,
  ],
  templateUrl: './api-key-inspector.html',
  styleUrl: './api-key-inspector.scss',
})
export class ApiKeyInspector {
  readonly apiKey = input.required<ApiKey>();
  /** Whether the page saves what the quick form changes. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly saved = output<Partial<ApiKey>>();

  protected readonly way = signal('');
}
