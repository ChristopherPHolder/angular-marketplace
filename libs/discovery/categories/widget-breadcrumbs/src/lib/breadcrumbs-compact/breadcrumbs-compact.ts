import { Component, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Link } from '@marketplace/design-system/link';
import { BreadcrumbsOptions } from '../breadcrumbs-options';
import { BreadcrumbsStep } from '../breadcrumbs-step';

/** Small, with only a line between the steps. */
@Component({
  selector: 'discovery-breadcrumbs-compact',
  imports: [Link, MarketLink, TextPipe],
  template: `<nav [attr.aria-label]="options().title | text">
    @for (step of steps(); track step.path) {
      @if ($last) {
        <span aria-current="page">{{ step.label | text }}</span>
      } @else {
        <a dsLink look="quiet" [coreMarketLink]="step.path">{{
          step.label | text
        }}</a>
      }
    }
  </nav>`,
  styles: `
    nav {
      display: flex;
      flex-wrap: wrap;
      font-size: 0.8125rem;
    }
    nav > :not(:last-child)::after {
      content: '/';
      margin-inline: calc(var(--space) * 2);
      color: var(--color-text-muted);
    }
    span {
      color: var(--color-text-muted);
    }
  `,
})
export class BreadcrumbsCompact {
  readonly options = input.required<BreadcrumbsOptions>();
  readonly steps = input.required<readonly BreadcrumbsStep[]>();
}
