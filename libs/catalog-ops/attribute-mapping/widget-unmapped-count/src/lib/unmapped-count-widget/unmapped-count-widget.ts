import { Component, computed, inject } from '@angular/core';
import { AttributeMappingStore } from '@marketplace/catalog-ops/attribute-mapping/data-access';
import { Goal } from '@marketplace/core/charts/ui';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import {
  UnmappedCountOptions,
  readUnmappedCountOptions,
} from '../unmapped-count-options';

/** How many rules are already working. */
@Component({
  selector: 'catalog-ops-unmapped-count-widget',
  imports: [EmptyState, ErrorMessage, Goal, LoadingState, TextPipe],
  template: `@if (businessRules.hasValue()) {
      @if (!businessRules.value().items.length) {
        <ds-empty-state [heading]="'No rule is written' | text" [level]="3" />
      } @else {
        @if (!label) {
          <h2>{{ options.title | text }}</h2>
        }
        <core-goal
          [label]="options.title | text"
          [value]="value()"
          [target]="target()"
          reached="live"
          open="to finish"
        />
      }
    } @else if (businessRules.error()) {
      <core-error-message
        message="We couldn’t load the rules"
        (retry)="businessRules.reload()"
      />
    } @else {
      <ds-loading-state like="bar" [label]="'Loading' | text" />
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
    '[hidden]': `options.whenEmpty === 'hide' && ((businessRules.hasValue() && !businessRules.value().items.length))`,
  },
})
export class UnmappedCountWidget {
  private readonly widget = injectWidget<UnmappedCountOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(AttributeMappingStore);
  protected readonly options = readUnmappedCountOptions(this.widget.options);
  protected readonly businessRules = this.store.list(() => ({ pageSize: 100 }));
  private readonly all = computed(() =>
    this.businessRules.hasValue()
      ? (this.businessRules.value()?.items ?? [])
      : [],
  );
  protected readonly value = computed(() =>
    this.all()
      .filter(({ status }) => status === 'live')
      .reduce((total, _) => total + 1, 0),
  );
  protected readonly target = computed(() => this.all().length);
}
