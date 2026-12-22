import { Component, computed, signal } from '@angular/core';
import {
  CompanyTextPipe,
  Part,
  ReachablePipe,
} from '@marketplace/company-site/parts/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Button } from '@marketplace/design-system/button';
import { Icon } from '@marketplace/design-system/icon';
import { TabKeys } from '@marketplace/design-system/tabs';
import { WhatWeDoOptions, readWhatWeDoOptions } from '../what-we-do-options';

/**
 * What the company does, told to whoever reads it: they say what they want to
 * do, and the page answers for them.
 */
@Component({
  selector: 'company-site-what-we-do-widget',
  imports: [
    Button,
    CompanyTextPipe,
    Icon,
    MarketLink,
    Part,
    ReachablePipe,
    TabKeys,
  ],
  templateUrl: './what-we-do-widget.html',
  styleUrl: './what-we-do-widget.scss',
})
export class WhatWeDoWidget {
  private readonly widget = injectWidget<WhatWeDoOptions>();

  protected readonly options = readWhatWeDoOptions(this.widget.options);
  protected readonly heading = this.widget.label ? '' : this.options.heading;
  protected readonly chosen = signal(0);
  protected readonly audience = computed(
    () => this.options.audiences[this.chosen()],
  );
}
