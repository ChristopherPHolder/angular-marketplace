import { Component, inject } from '@angular/core';
import { FormsStore } from '@marketplace/content/forms/data-access';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { FormAnswerCard } from '@marketplace/entities/form-answer/ui';
import {
  FormAnswersTodayOptions,
  readFormAnswersTodayOptions,
} from '../form-answers-today-options';

/** What people sent through the forms lately. */
@Component({
  selector: 'content-form-answers-today-widget',
  imports: [
    Arrangement,
    Each,
    EmptyState,
    ErrorMessage,
    FormAnswerCard,
    LoadingState,
    TextPipe,
  ],
  templateUrl: './form-answers-today-widget.html',
  styles: `
    :host {
      display: block;
      container-type: inline-size;
    }
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.375rem / 1.3 var(--font-heading);
      text-wrap: balance;
    }
  `,
  host: {
    '[hidden]': `options.whenEmpty === 'hide' && ((formAnswers.hasValue() && !formAnswers.value().items.length))`,
  },
})
export class FormAnswersTodayWidget {
  private readonly widget = injectWidget<FormAnswersTodayOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(FormsStore);
  protected readonly options = readFormAnswersTodayOptions(this.widget.options);
  protected readonly formAnswers = this.store.formAnswers(() => ({
    sort: '-sentAt',
    pageSize: this.options.count,
  }));
}
