import { Component, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Icon } from '@marketplace/design-system/icon';
import { Link } from '@marketplace/design-system/link';
import { BreadcrumbsStep } from '../breadcrumbs-step';

/** Only the step before this one. */
@Component({
  selector: 'discovery-breadcrumbs-back-link',
  imports: [Icon, Link, MarketLink, TextPipe],
  template: `@if (steps().at(-2); as step) {
    <a dsLink look="standalone" [coreMarketLink]="step.path"
      ><ds-icon name="arrow-left" />
      {{ 'Back to {name}' | text: { name: step.label | text } }}</a
    >
  }`,
  styles: `
    a {
      display: inline-flex;
      align-items: center;
      gap: calc(var(--space) * 2);
      min-block-size: 44px;
    }
  `,
})
export class BreadcrumbsBackLink {
  readonly steps = input.required<readonly BreadcrumbsStep[]>();
}
