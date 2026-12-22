import { Component, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Dropdown } from '@marketplace/design-system/dropdown';
import { MenuItem } from '@marketplace/design-system/menu';
import { BreadcrumbsStep } from '../breadcrumbs-step';

/** Where you are, and the way up in a menu. */
@Component({
  selector: 'discovery-breadcrumbs-menu',
  imports: [Dropdown, MarketLink, MenuItem, TextPipe],
  template: `<ds-dropdown [label]="steps().at(-1)?.label ?? '' | text">
    @for (step of steps().slice(0, -1); track step.path) {
      <a dsMenuItem [coreMarketLink]="step.path">{{ step.label | text }}</a>
    }
  </ds-dropdown>`,
})
export class BreadcrumbsMenu {
  readonly steps = input.required<readonly BreadcrumbsStep[]>();
}
