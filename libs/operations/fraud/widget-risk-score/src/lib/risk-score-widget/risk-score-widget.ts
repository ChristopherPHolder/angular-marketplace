import { Component, computed, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Link } from '@marketplace/design-system/link';
import { Progress } from '@marketplace/design-system/progress';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { FraudStore } from '@marketplace/operations/fraud/data-access';
import { RiskScoreOptions, readRiskScoreOptions } from '../risk-score-options';

/** The account that needs a look the most, and how many others do. */
@Component({
  selector: 'operations-risk-score-widget',
  imports: [ErrorMessage, Link, LoadingState, MarketLink, Progress, TextPipe],
  template: `
    @if (!label) {
      <h2>{{ options.title | text }}</h2>
    }
    @if (cases.hasValue()) {
      @if (worst(); as one) {
        <div class="worst">
          <ds-progress shape="ring" [label]="'Risk' | text" [value]="one.score">
            <strong>{{ one.score }}</strong>
          </ds-progress>
          <span>
            <a
              dsLink
              [coreMarketLink]="'operations/fraud/fraud-case/' + one.id"
              >{{ one.name }}</a
            >
            <small>{{ one.hits[0]?.name ?? '' | text }}</small>
          </span>
        </div>
        @if (open().length > 1) {
          <a
            dsLink
            look="standalone"
            coreMarketLink="operations/fraud"
            [marketLinkParams]="{ status: 'open' }"
            >{{ 'All {count}' | text: { count: open().length } }}</a
          >
        }
      } @else {
        <p>{{ 'Nobody stands out right now.' | text }}</p>
      }
    } @else if (cases.error()) {
      <core-error-message
        message="We couldn’t load the fraud alerts"
        (retry)="cases.reload()"
      />
    } @else {
      <ds-loading-state like="text" [label]="'Loading' | text" />
    }
  `,
  styles: `
    :host {
      display: grid;
      gap: calc(var(--space) * 3);
      justify-items: start;
    }
    h2,
    p {
      margin: 0;
    }
    h2 {
      font: 600 1rem / 1.3 var(--font-heading);
    }
    .worst {
      display: flex;
      align-items: center;
      gap: calc(var(--space) * 4);
    }
    .worst > span {
      display: grid;
      justify-items: start;
    }
    small,
    p {
      color: var(--color-text-muted);
    }
  `,
})
export class RiskScoreWidget {
  private readonly widget = injectWidget<RiskScoreOptions>();
  protected readonly label = this.widget.label;
  protected readonly options = readRiskScoreOptions(this.widget.options);

  protected readonly cases = inject(FraudStore).cases();
  protected readonly open = computed(() =>
    this.cases.hasValue()
      ? this.cases.value().filter(({ status }) => status === 'open')
      : [],
  );
  protected readonly worst = computed(() => this.open().at(0));
}
