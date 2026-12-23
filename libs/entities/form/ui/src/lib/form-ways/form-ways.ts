import {
  Component,
  booleanAttribute,
  input,
  output,
  signal,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import { Form } from '@marketplace/entities/form/model';

import { FormBoard } from '../form-board/form-board';
import { FormMonth } from '../form-month/form-month';
import { FormTimeline } from '../form-timeline/form-timeline';
import { FormComparison } from '../form-comparison/form-comparison';
import { FormBreakdown } from '../form-breakdown/form-breakdown';
import { FormFigures } from '../form-figures/form-figures';
import { FormListSheet } from '../form-list-sheet/form-list-sheet';
import { FormBulk } from '../form-bulk/form-bulk';

/** The forms of a page, seen the way somebody picks. What is put inside is the usual list. */
@Component({
  selector: 'entity-form-ways',
  imports: [
    FormBoard,
    FormBreakdown,
    FormBulk,
    FormComparison,
    FormFigures,
    FormListSheet,
    FormMonth,
    FormTimeline,
    TextPipe,
  ],
  templateUrl: './form-ways.html',
  styleUrl: './form-ways.scss',
})
export class FormWays {
  readonly forms = input.required<readonly Form[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();
  /** Whether the page can move them on. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly moved = output<{
    readonly ids: readonly string[];
    readonly status: Form['status'];
  }>();

  protected readonly way = signal('list');
}
