import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { PlanRow } from '@marketplace/entities/plan/ui';
import { ServiceContractsStore } from '@marketplace/field-service/service-contracts/data-access';
import {
  ResponseTargetOptions,
  readResponseTargetOptions,
} from '../response-target-options';

/** Plans and what they promise. */
@Component({
  selector: 'field-service-response-target-widget',
  imports: [EmptyState, ErrorMessage, LoadingState, PlanRow, TextPipe],
  templateUrl: './response-target-widget.html',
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
    .items {
      display: grid;
      gap: calc(var(--space) * 4);
      margin: 0;
      padding: 0;
      list-style: none;
    }
    .items {
      gap: 0;
      font-size: 0.875rem;
    }
    li {
      padding-block: calc(var(--space) * 2);
      border-block-end: 1px solid var(--color-border);
    }
  `,
  host: {
    '[hidden]': `options.whenEmpty === 'hide' && ((plans.hasValue() && !plans.value().items.length))`,
  },
})
export class ResponseTargetWidget {
  private readonly widget = injectWidget<ResponseTargetOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(ServiceContractsStore);
  protected readonly options = readResponseTargetOptions(this.widget.options);
  protected readonly plans = this.store.plans(() => ({
    sort: 'name',
    filters: { status: 'offered' },
    pageSize: this.options.count,
  }));
}
