import { Component, inject } from '@angular/core';
import { RunsStore } from '@marketplace/automation/runs/data-access';
import { RunList } from '@marketplace/automation/runs/ui';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Skeleton } from '@marketplace/design-system/skeleton';

/** What stopped halfway and needs somebody. */
@Component({
  selector: 'automation-failed-runs-widget',
  imports: [ErrorMessage, MarketLink, RunList, Skeleton, TextPipe],
  template: `<h2>{{ 'Runs that failed' | text }}</h2>
    @if (runs.hasValue()) {
      @if (runs.value().items.length) {
        <automation-run-list [runs]="runs.value().items" />
        @if (runs.value().total > most) {
          <a
            coreMarketLink="automation/runs"
            [marketLinkParams]="{ status: 'failed' }"
            >{{ 'See all {count}' | text: { count: runs.value().total } }}</a
          >
        }
      } @else {
        <p>{{ 'Nothing failed. Everything runs by itself.' | text }}</p>
      }
    } @else if (runs.error()) {
      <core-error-message
        message="We can’t show the runs right now."
        (retry)="runs.reload()"
      />
    } @else {
      <ds-skeleton shape="block" height="12rem" />
    }`,
  styles: `
    :host {
      display: grid;
      gap: calc(var(--space) * 3);
    }
    h2,
    p {
      margin: 0;
    }
    h2 {
      font: 600 1.125rem / 1.3 var(--font-body);
    }
    p {
      color: var(--color-text-muted);
    }
  `,
})
export class FailedRunsWidget {
  /** More than that is work for the page. */
  protected readonly most = 4;
  protected readonly runs = inject(RunsStore).list(() => ({
    filters: { status: 'failed' },
    sort: '-startedAt',
    pageSize: this.most,
  }));
}
