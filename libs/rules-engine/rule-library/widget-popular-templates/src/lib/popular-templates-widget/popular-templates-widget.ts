import { Component, computed, inject } from '@angular/core';
import { ChartSlice } from '@marketplace/core/charts/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { BreakdownTable } from '@marketplace/core/reporting/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { RuleLibraryStore } from '@marketplace/rules-engine/rule-library/data-access';
import {
  PopularTemplatesOptions,
  readPopularTemplatesOptions,
} from '../popular-templates-options';

/** Templates that teams take most. */
@Component({
  selector: 'rules-engine-popular-templates-widget',
  imports: [BreakdownTable, EmptyState, ErrorMessage, LoadingState, TextPipe],
  template: `@if (apps.hasValue()) {
      @if (!rows().length) {
        <ds-empty-state [heading]="'No templates yet' | text" [level]="3" />
      } @else {
        @if (!label) {
          <h2>{{ options.title | text }}</h2>
        }
        <core-breakdown-table
          hideLabel
          hideShares
          [label]="options.title"
          partLabel="Template"
          valueLabel="Uses"
          [parts]="entries()"
          [format]="{ maximumFractionDigits: 1 }"
        />
      }
    } @else if (apps.error()) {
      <core-error-message
        message="We couldn’t load the apps"
        (retry)="apps.reload()"
      />
    } @else {
      <ds-loading-state like="list" [label]="'Loading' | text" />
    }`,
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
    '[hidden]': `options.whenEmpty === 'hide' && ((apps.hasValue() && !rows().length))`,
  },
})
export class PopularTemplatesWidget {
  private readonly widget = injectWidget<PopularTemplatesOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(RuleLibraryStore);
  protected readonly options = readPopularTemplatesOptions(this.widget.options);
  protected readonly apps = this.store.list(() => ({ pageSize: 100 }));
  protected readonly rows = computed(() =>
    (this.apps.hasValue() ? (this.apps.value()?.items ?? []) : []).map(
      (one) => ({ label: one.name, value: one.installs }),
    ),
  );
  protected readonly entries = computed((): readonly ChartSlice[] =>
    this.rows()
      .map((row) => ({ label: row.label, value: row.value }))
      .toSorted((one, other) => other.value - one.value),
  );
}
