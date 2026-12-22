import { Component, computed, input } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import { CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import {
  FORM_ANSWER_PLACE_OPTIONS,
  FormAnswer,
  formAnswerOption,
} from '@marketplace/entities/form-answer/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { FormAnswerLabel } from '../form-answer-label/form-answer-label';
import { FormAnswerTitlePipe } from '../form-answer-title-pipe';

/** One line in a list. Facts leave from the right when there is less room. */
@Component({
  selector: 'entity-form-answer-row',
  imports: [
    Badge,
    CardLink,
    DatePipe,
    FormAnswerLabel,
    FormAnswerTitlePipe,
    Icon,
    MarketLink,
    NumberPipe,
    TextPipe,
  ],
  templateUrl: './form-answer-row.html',
  styleUrl: './form-answer-row.scss',
})
export class FormAnswerRow {
  readonly formAnswer = input.required<FormAnswer>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();

  protected readonly placeOption = computed(() =>
    formAnswerOption(FORM_ANSWER_PLACE_OPTIONS, this.formAnswer().place),
  );
}
