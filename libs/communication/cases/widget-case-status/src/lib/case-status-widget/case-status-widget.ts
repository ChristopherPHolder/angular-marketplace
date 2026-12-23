import { Component, inject } from '@angular/core';
import { CasesStore } from '@marketplace/communication/cases/data-access';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import {
  CaseStatusOptions,
  readCaseStatusOptions,
} from '../case-status-options';
import { CaseStatusView } from '../case-status-view/case-status-view';

/** Somebody’s newest case, and who has to do what. */
@Component({
  selector: 'communication-case-status-widget',
  imports: [CaseStatusView, EmptyState, ErrorMessage, LoadingState, TextPipe],
  template: `@if (cases.hasValue()) {
      @if (!cases.value().items.length) {
        <ds-empty-state
          [heading]="'You have no open case' | text"
          [level]="3"
        />
      } @else {
        @if (!label) {
          <h2>{{ options.title | text }}</h2>
        }
        <communication-case-status-view [one]="cases.value().items[0]" />
      }
    } @else if (cases.error()) {
      <core-error-message
        message="We couldn’t load the cases"
        (retry)="cases.reload()"
      />
    } @else {
      <ds-loading-state like="card" [label]="'Loading' | text" />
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
    '[hidden]': `options.whenEmpty === 'hide' && ((cases.hasValue() && !cases.value().items.length))`,
  },
})
export class CaseStatusWidget {
  private readonly widget = injectWidget<CaseStatusOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(CasesStore);
  protected readonly options = readCaseStatusOptions(this.widget.options);
  protected readonly cases = this.store.list(() => ({
    sort: '-updatedAt',
    pageSize: 1,
  }));
}
