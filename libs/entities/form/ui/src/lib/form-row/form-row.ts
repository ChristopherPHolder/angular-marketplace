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
  FORM_KIND_OPTIONS,
  Form,
  formOption,
} from '@marketplace/entities/form/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { FormLabel } from '../form-label/form-label';
import { FormTitlePipe } from '../form-title-pipe';

/** One line in a list. Facts leave from the right when there is less room. */
@Component({
  selector: 'entity-form-row',
  imports: [
    Badge,
    CardLink,
    DatePipe,
    FormLabel,
    FormTitlePipe,
    Icon,
    MarketLink,
    NumberPipe,
    TextPipe,
  ],
  templateUrl: './form-row.html',
  styleUrl: './form-row.scss',
})
export class FormRow {
  readonly form = input.required<Form>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();

  protected readonly kindOption = computed(() =>
    formOption(FORM_KIND_OPTIONS, this.form().kind),
  );
}
