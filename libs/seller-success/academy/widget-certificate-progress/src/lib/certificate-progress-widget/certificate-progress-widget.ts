import { Component, computed, inject } from '@angular/core';
import { Goal } from '@marketplace/core/charts/ui';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { AcademyStore } from '@marketplace/seller-success/academy/data-access';
import {
  CertificateProgressOptions,
  readCertificateProgressOptions,
} from '../certificate-progress-options';

/** How much of the academy is ready. */
@Component({
  selector: 'seller-success-certificate-progress-widget',
  imports: [EmptyState, ErrorMessage, Goal, LoadingState, TextPipe],
  template: `@if (courses.hasValue()) {
      @if (!courses.value().items.length) {
        <ds-empty-state [heading]="'No course yet' | text" [level]="3" />
      } @else {
        @if (!label) {
          <h2>{{ options.title | text }}</h2>
        }
        <core-goal
          [label]="options.title | text"
          [value]="value()"
          [target]="target()"
          reached="ready"
          open="in the works"
        />
      }
    } @else if (courses.error()) {
      <core-error-message
        message="We couldn’t load the courses"
        (retry)="courses.reload()"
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
    '[hidden]': `options.whenEmpty === 'hide' && ((courses.hasValue() && !courses.value().items.length))`,
  },
})
export class CertificateProgressWidget {
  private readonly widget = injectWidget<CertificateProgressOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(AcademyStore);
  protected readonly options = readCertificateProgressOptions(
    this.widget.options,
  );
  protected readonly courses = this.store.list(() => ({ pageSize: 100 }));
  private readonly all = computed(() =>
    this.courses.hasValue() ? (this.courses.value()?.items ?? []) : [],
  );
  protected readonly value = computed(() =>
    this.all()
      .filter(({ status }) => status === 'published')
      .reduce((total, _) => total + 1, 0),
  );
  protected readonly target = computed(() => this.all().length);
}
