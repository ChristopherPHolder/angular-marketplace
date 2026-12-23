import {
  Component,
  booleanAttribute,
  input,
  output,
  signal,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import { Policy } from '@marketplace/entities/policy/model';

import { PolicyBoard } from '../policy-board/policy-board';
import { PolicyMonth } from '../policy-month/policy-month';
import { PolicyTimeline } from '../policy-timeline/policy-timeline';
import { PolicyComparison } from '../policy-comparison/policy-comparison';
import { PolicyBreakdown } from '../policy-breakdown/policy-breakdown';
import { PolicyListSheet } from '../policy-list-sheet/policy-list-sheet';
import { PolicyBulk } from '../policy-bulk/policy-bulk';

/** The policies of a page, seen the way somebody picks. What is put inside is the usual list. */
@Component({
  selector: 'entity-policy-ways',
  imports: [
    PolicyBoard,
    PolicyBreakdown,
    PolicyBulk,
    PolicyComparison,
    PolicyListSheet,
    PolicyMonth,
    PolicyTimeline,
    TextPipe,
  ],
  templateUrl: './policy-ways.html',
  styleUrl: './policy-ways.scss',
})
export class PolicyWays {
  readonly policies = input.required<readonly Policy[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();
  /** Whether the page can move them on. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly moved = output<{
    readonly ids: readonly string[];
    readonly status: Policy['status'];
  }>();

  protected readonly way = signal('list');
}
