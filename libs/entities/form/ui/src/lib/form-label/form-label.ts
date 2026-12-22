import { Component, computed, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import {
  FORM_STATUSES,
  Form,
  formOption,
} from '@marketplace/entities/form/model';

/** Where it stands, in a word and a color: draft, open, closed, archived. */
@Component({
  selector: 'entity-form-label',
  imports: [Badge, TextPipe],
  templateUrl: './form-label.html',
  styleUrl: './form-label.scss',
})
export class FormLabel {
  readonly form = input.required<Form>();

  protected readonly status = computed(() =>
    formOption(FORM_STATUSES, this.form().status),
  );
}
