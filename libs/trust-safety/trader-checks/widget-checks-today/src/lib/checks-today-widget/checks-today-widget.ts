import { Component, computed, inject } from '@angular/core';
import { Goal } from '@marketplace/core/charts/ui';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { TraderChecksStore } from '@marketplace/trust-safety/trader-checks/data-access';
import {
  ChecksTodayOptions,
  readChecksTodayOptions,
} from '../checks-today-options';

/** How much of the proof on file has been checked. */
@Component({
  selector: 'trust-safety-checks-today-widget',
  imports: [EmptyState, ErrorMessage, Goal, LoadingState, TextPipe],
  template: `@if (certificates.hasValue()) {
      @if (!certificates.value().items.length) {
        <ds-empty-state
          [heading]="'Nothing was handed in' | text"
          [level]="3"
        />
      } @else {
        @if (!label) {
          <h2>{{ options.title | text }}</h2>
        }
        <core-goal
          [label]="options.title | text"
          [value]="value()"
          [target]="target()"
          reached="checked"
          open="still to check"
        />
      }
    } @else if (certificates.error()) {
      <core-error-message
        message="We couldn’t load the certificates"
        (retry)="certificates.reload()"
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
    '[hidden]': `options.whenEmpty === 'hide' && ((certificates.hasValue() && !certificates.value().items.length))`,
  },
})
export class ChecksTodayWidget {
  private readonly widget = injectWidget<ChecksTodayOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(TraderChecksStore);
  protected readonly options = readChecksTodayOptions(this.widget.options);
  protected readonly certificates = this.store.certificates(() => ({
    pageSize: 100,
  }));
  private readonly all = computed(() =>
    this.certificates.hasValue()
      ? (this.certificates.value()?.items ?? [])
      : [],
  );
  protected readonly value = computed(() =>
    this.all()
      .filter(({ status }) => status === 'valid')
      .reduce((total, _) => total + 1, 0),
  );
  protected readonly target = computed(() => this.all().length);
}
