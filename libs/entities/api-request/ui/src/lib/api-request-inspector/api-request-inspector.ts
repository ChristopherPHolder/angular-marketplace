import {
  Component,
  booleanAttribute,
  input,
  output,
  signal,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import { ApiRequest } from '@marketplace/entities/api-request/model';

import { ApiRequestDetailPanel } from '../api-request-detail-panel/api-request-detail-panel';
import { ApiRequestPrintSheet } from '../api-request-print-sheet/api-request-print-sheet';
import { ApiRequestQuickEdit } from '../api-request-quick-edit/api-request-quick-edit';
import { ApiRequestActivity } from '../api-request-activity/api-request-activity';

/** More ways to look at one request. Nothing is open until somebody asks. */
@Component({
  selector: 'entity-api-request-inspector',
  imports: [
    ApiRequestActivity,
    ApiRequestDetailPanel,
    ApiRequestPrintSheet,
    ApiRequestQuickEdit,
    TextPipe,
  ],
  templateUrl: './api-request-inspector.html',
  styleUrl: './api-request-inspector.scss',
})
export class ApiRequestInspector {
  readonly apiRequest = input.required<ApiRequest>();
  /** Whether the page saves what the quick form changes. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly saved = output<Partial<ApiRequest>>();

  protected readonly way = signal('');
}
