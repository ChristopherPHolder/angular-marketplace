import { Component, computed, input } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  FORM_KIND_OPTIONS,
  FORM_STATUSES,
  Form,
} from '@marketplace/entities/form/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { FormTitlePipe } from '../form-title-pipe';

/** Forms in one column for each status, with what each column adds up to. */
@Component({
  selector: 'entity-form-board',
  imports: [DatePipe, FormTitlePipe, MarketLink, NumberPipe, TextPipe],
  templateUrl: './form-board.html',
  styleUrl: './form-board.scss',
})
export class FormBoard {
  readonly forms = input.required<readonly Form[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly columns = computed(() =>
    FORM_STATUSES.map((status) => {
      const all = this.forms().filter((one) => one.status === status.value);
      return {
        status,
        all,
        sum: all.reduce((total, one) => total + (one.most ?? 0), 0),
      };
    }),
  );

  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly FORM_KIND_OPTIONS = FORM_KIND_OPTIONS;
}
