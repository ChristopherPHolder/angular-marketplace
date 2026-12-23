import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { FormRow } from '@marketplace/entities/form/ui';
import { SiteSurveysStore } from '@marketplace/field-service/site-surveys/data-access';
import { HazardsOptions, readHazardsOptions } from '../hazards-options';

/** Checks that are still drafts. */
@Component({
  selector: 'field-service-hazards-widget',
  imports: [EmptyState, ErrorMessage, FormRow, LoadingState, TextPipe],
  templateUrl: './hazards-widget.html',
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
    '[hidden]': `options.whenEmpty === 'hide' && ((forms.hasValue() && !forms.value().items.length))`,
  },
})
export class HazardsWidget {
  private readonly widget = injectWidget<HazardsOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(SiteSurveysStore);
  protected readonly options = readHazardsOptions(this.widget.options);
  protected readonly forms = this.store.list(() => ({
    sort: '-updatedAt',
    filters: { status: 'draft' },
    pageSize: this.options.count,
  }));
}
