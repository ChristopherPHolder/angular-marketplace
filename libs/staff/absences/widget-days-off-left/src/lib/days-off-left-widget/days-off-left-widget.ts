import { Component, computed, inject } from '@angular/core';
import { Goal } from '@marketplace/core/charts/ui';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Session } from '@marketplace/core/session/util';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { AbsencesStore } from '@marketplace/staff/absences/data-access';
import {
  DaysOffLeftOptions,
  readDaysOffLeftOptions,
} from '../days-off-left-options';

/** How many of the days off of the year are taken. */
@Component({
  selector: 'staff-days-off-left-widget',
  imports: [EmptyState, ErrorMessage, Goal, LoadingState, TextPipe],
  template: `@if (absences.hasValue()) {
      @if (!absences.value().items.length) {
        <ds-empty-state
          [heading]="'You haven’t taken any days off yet' | text"
          [level]="3"
        />
      } @else {
        @if (!label) {
          <h2>{{ options.title | text }}</h2>
        }
        <core-goal
          [label]="options.title | text"
          [value]="value()"
          [target]="options.target"
          reached="taken"
          open="left"
        />
      }
    } @else if (absences.error()) {
      <core-error-message
        message="We couldn’t load the absences"
        (retry)="absences.reload()"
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
    '[hidden]': `options.whenEmpty === 'hide' && ((absences.hasValue() && !absences.value().items.length))`,
  },
})
export class DaysOffLeftWidget {
  private readonly widget = injectWidget<DaysOffLeftOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(AbsencesStore);
  private readonly session = inject(Session);
  protected readonly options = readDaysOffLeftOptions(this.widget.options);
  protected readonly absences = this.store.list(() => ({
    filters: { userId: this.session.user()?.id ?? '' },
    pageSize: 100,
  }));
  private readonly all = computed(() =>
    this.absences.hasValue() ? (this.absences.value()?.items ?? []) : [],
  );
  protected readonly value = computed(() =>
    this.all()
      .filter(({ status }) => status === 'approved')
      .reduce(
        (total, one) =>
          total +
          Math.round(
            (Date.parse(one.until) - Date.parse(one.from)) / 86_400_000,
          ) +
          1,
        0,
      ),
  );
}
