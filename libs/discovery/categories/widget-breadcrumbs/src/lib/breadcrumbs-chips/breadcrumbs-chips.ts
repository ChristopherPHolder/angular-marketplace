import { Component, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Button } from '@marketplace/design-system/button';
import { BreadcrumbsOptions } from '../breadcrumbs-options';
import { BreadcrumbsStep } from '../breadcrumbs-step';

/** A chip for each step, easy to hit with a thumb. */
@Component({
  selector: 'discovery-breadcrumbs-chips',
  imports: [Button, MarketLink, TextPipe],
  template: `<nav [attr.aria-label]="options().title | text">
    @for (step of steps(); track step.path) {
      <a
        dsButton
        size="small"
        [variant]="$last ? 'primary' : 'secondary'"
        [attr.aria-current]="$last ? 'page' : null"
        [coreMarketLink]="step.path"
        >{{ step.label | text }}</a
      >
    }
  </nav>`,
  styles: `
    nav {
      display: flex;
      gap: calc(var(--space) * 2);
      overflow-x: auto;
    }
    a {
      flex: none;
    }
  `,
})
export class BreadcrumbsChips {
  readonly options = input.required<BreadcrumbsOptions>();
  readonly steps = input.required<readonly BreadcrumbsStep[]>();
}
