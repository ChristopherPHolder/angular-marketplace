import {
  Component,
  booleanAttribute,
  input,
  output,
  signal,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import { ApiKey } from '@marketplace/entities/api-key/model';

import { ApiKeyBoard } from '../api-key-board/api-key-board';
import { ApiKeyMonth } from '../api-key-month/api-key-month';
import { ApiKeyTimeline } from '../api-key-timeline/api-key-timeline';
import { ApiKeyComparison } from '../api-key-comparison/api-key-comparison';
import { ApiKeyBreakdown } from '../api-key-breakdown/api-key-breakdown';
import { ApiKeyFigures } from '../api-key-figures/api-key-figures';
import { ApiKeyListSheet } from '../api-key-list-sheet/api-key-list-sheet';
import { ApiKeyBulk } from '../api-key-bulk/api-key-bulk';

/** The aPI keys of a page, seen the way somebody picks. What is put inside is the usual list. */
@Component({
  selector: 'entity-api-key-ways',
  imports: [
    ApiKeyBoard,
    ApiKeyBreakdown,
    ApiKeyBulk,
    ApiKeyComparison,
    ApiKeyFigures,
    ApiKeyListSheet,
    ApiKeyMonth,
    ApiKeyTimeline,
    TextPipe,
  ],
  templateUrl: './api-key-ways.html',
  styleUrl: './api-key-ways.scss',
})
export class ApiKeyWays {
  readonly apiKeys = input.required<readonly ApiKey[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();
  /** Whether the page can move them on. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly moved = output<{
    readonly ids: readonly string[];
    readonly status: ApiKey['status'];
  }>();

  protected readonly way = signal('list');
}
