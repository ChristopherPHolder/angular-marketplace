import { Component, computed, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { marketUrl } from '@marketplace/core/navigation/util';
import {
  Breadcrumb,
  BreadcrumbItem,
} from '@marketplace/design-system/breadcrumb';
import { BreadcrumbsOptions } from '../breadcrumbs-options';
import { BreadcrumbsStep } from '../breadcrumbs-step';

/** All steps, with the ones in the middle folded when there are many. */
@Component({
  selector: 'discovery-breadcrumbs-full',
  imports: [Breadcrumb, TextPipe],
  template: `<ds-breadcrumb
    [label]="options().title | text"
    [moreLabel]="'Show the steps in between' | text"
    [items]="items()"
  />`,
})
export class BreadcrumbsFull {
  readonly options = input.required<BreadcrumbsOptions>();
  readonly steps = input.required<readonly BreadcrumbsStep[]>();
  readonly market = input.required<string>();

  protected readonly items = computed((): BreadcrumbItem[] =>
    this.steps().map(({ label, path }, index, all) =>
      index === all.length - 1
        ? { label }
        : { label, link: marketUrl(this.market(), path) },
    ),
  );
}
