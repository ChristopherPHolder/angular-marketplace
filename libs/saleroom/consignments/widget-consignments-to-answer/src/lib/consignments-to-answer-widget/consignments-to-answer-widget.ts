import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { ConsignmentRow } from '@marketplace/entities/consignment/ui';
import { ConsignmentsStore } from '@marketplace/saleroom/consignments/data-access';
import {
  ConsignmentsToAnswerOptions,
  readConsignmentsToAnswerOptions,
} from '../consignments-to-answer-options';

/** What people offered for a sale and still wait to hear about. */
@Component({
  selector: 'saleroom-consignments-to-answer-widget',
  imports: [
    Arrangement,
    ConsignmentRow,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    TextPipe,
  ],
  templateUrl: './consignments-to-answer-widget.html',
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
    '[hidden]': `options.whenEmpty === 'hide' && ((consignments.hasValue() && !consignments.value().items.length))`,
  },
})
export class ConsignmentsToAnswerWidget {
  private readonly widget = injectWidget<ConsignmentsToAnswerOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(ConsignmentsStore);
  protected readonly options = readConsignmentsToAnswerOptions(
    this.widget.options,
  );
  protected readonly consignments = this.store.list(() => ({
    sort: 'receivedAt',
    filters: { status: 'offered' },
    pageSize: this.options.count,
  }));
}
