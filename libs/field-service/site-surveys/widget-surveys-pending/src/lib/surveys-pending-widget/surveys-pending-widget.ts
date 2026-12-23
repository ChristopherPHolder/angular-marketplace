import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import {
  ChoicePipe,
  DatePipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { Link } from '@marketplace/design-system/link';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { Table, TableContainer } from '@marketplace/design-system/table';
import { FORM_KIND_OPTIONS } from '@marketplace/entities/form/model';
import { FormLabel, FormTitlePipe } from '@marketplace/entities/form/ui';
import { SiteSurveysStore } from '@marketplace/field-service/site-surveys/data-access';
import {
  SurveysPendingOptions,
  readSurveysPendingOptions,
} from '../surveys-pending-options';

/** Surveys that are still open. */
@Component({
  selector: 'field-service-surveys-pending-widget',
  imports: [
    ChoicePipe,
    DatePipe,
    EmptyState,
    ErrorMessage,
    FormLabel,
    FormTitlePipe,
    Link,
    LoadingState,
    MarketLink,
    Table,
    TableContainer,
    TextPipe,
  ],
  templateUrl: './surveys-pending-widget.html',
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
    tbody th {
      font-weight: 600;
      text-align: start;
    }
  `,
  host: {
    '[hidden]': `options.whenEmpty === 'hide' && ((forms.hasValue() && !forms.value().items.length))`,
  },
})
export class SurveysPendingWidget {
  private readonly widget = injectWidget<SurveysPendingOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(SiteSurveysStore);
  protected readonly options = readSurveysPendingOptions(this.widget.options);
  protected readonly forms = this.store.list(() => ({
    sort: '-updatedAt',
    filters: { status: 'open' },
    pageSize: this.options.count,
  }));
  protected readonly kindOptions = FORM_KIND_OPTIONS;
}
