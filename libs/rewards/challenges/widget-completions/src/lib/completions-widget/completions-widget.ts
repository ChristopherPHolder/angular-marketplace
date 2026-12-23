import { Component, computed, inject } from '@angular/core';
import { Goal } from '@marketplace/core/charts/ui';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { ChallengesStore } from '@marketplace/rewards/challenges/data-access';
import {
  CompletionsOptions,
  readCompletionsOptions,
} from '../completions-options';

/** How many challenges have ended. */
@Component({
  selector: 'rewards-completions-widget',
  imports: [EmptyState, ErrorMessage, Goal, LoadingState, TextPipe],
  template: `@if (campaigns.hasValue()) {
      @if (!campaigns.value().items.length) {
        <ds-empty-state [heading]="'No challenges yet' | text" [level]="3" />
      } @else {
        @if (!label) {
          <h2>{{ options.title | text }}</h2>
        }
        <core-goal
          [label]="options.title | text"
          [value]="value()"
          [target]="target()"
          reached="finished"
          open="still open"
        />
      }
    } @else if (campaigns.error()) {
      <core-error-message
        message="We couldn’t load the campaigns"
        (retry)="campaigns.reload()"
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
    '[hidden]': `options.whenEmpty === 'hide' && ((campaigns.hasValue() && !campaigns.value().items.length))`,
  },
})
export class CompletionsWidget {
  private readonly widget = injectWidget<CompletionsOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(ChallengesStore);
  protected readonly options = readCompletionsOptions(this.widget.options);
  protected readonly campaigns = this.store.list(() => ({ pageSize: 100 }));
  private readonly all = computed(() =>
    this.campaigns.hasValue() ? (this.campaigns.value()?.items ?? []) : [],
  );
  protected readonly value = computed(() =>
    this.all()
      .filter(({ status }) => status === 'ended')
      .reduce((total, _) => total + 1, 0),
  );
  protected readonly target = computed(() => this.all().length);
}
