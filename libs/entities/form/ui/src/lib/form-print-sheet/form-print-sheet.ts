import { Component, input } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { FORM_KIND_OPTIONS, Form } from '@marketplace/entities/form/model';

import { FormLabel } from '../form-label/form-label';
import { FormTitlePipe } from '../form-title-pipe';

/** One form on a sheet of paper, with room to sign. */
@Component({
  selector: 'entity-form-print-sheet',
  imports: [DatePipe, FormLabel, FormTitlePipe, NumberPipe, TextPipe],
  templateUrl: './form-print-sheet.html',
  styleUrl: './form-print-sheet.scss',
})
export class FormPrintSheet {
  readonly form = input.required<Form>();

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
