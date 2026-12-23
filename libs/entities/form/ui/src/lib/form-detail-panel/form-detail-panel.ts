import { Component, input, signal } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { FORM_KIND_OPTIONS, Form } from '@marketplace/entities/form/model';

import { FormTitlePipe } from '../form-title-pipe';

/** Everything about one form beside a list, in groups that fold. */
@Component({
  selector: 'entity-form-detail-panel',
  imports: [DatePipe, FormTitlePipe, NumberPipe, TextPipe],
  templateUrl: './form-detail-panel.html',
  styleUrl: './form-detail-panel.scss',
})
export class FormDetailPanel {
  readonly form = input.required<Form>();

  protected readonly copied = signal(false);
  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly FORM_KIND_OPTIONS = FORM_KIND_OPTIONS;

  protected async copy(): Promise<void> {
    await globalThis.navigator?.clipboard?.writeText(this.form().id);
    this.copied.set(true);
  }
}
