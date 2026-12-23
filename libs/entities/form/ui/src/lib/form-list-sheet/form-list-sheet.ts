import { Component, computed, input } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { FORM_KIND_OPTIONS, Form } from '@marketplace/entities/form/model';

import { FormTitlePipe } from '../form-title-pipe';

/** All forms as one table for paper, with sums below. */
@Component({
  selector: 'entity-form-list-sheet',
  imports: [DatePipe, FormTitlePipe, NumberPipe, TextPipe],
  templateUrl: './form-list-sheet.html',
  styleUrl: './form-list-sheet.scss',
})
export class FormListSheet {
  readonly forms = input.required<readonly Form[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly sums = computed(() => {
    const all = this.forms();
    return {
      most: all.reduce((total, one) => total + (one.most ?? 0), 0),
      answers: all.reduce((total, one) => total + (one.answers ?? 0), 0),
    };
  });

  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly FORM_KIND_OPTIONS = FORM_KIND_OPTIONS;

  protected print(): void {
    globalThis.print?.();
  }
}
