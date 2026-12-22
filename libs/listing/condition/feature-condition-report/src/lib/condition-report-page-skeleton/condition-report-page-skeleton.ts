import { Component } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Skeleton, SkeletonGroup } from '@marketplace/design-system/skeleton';
import { ListingSkeleton } from '@marketplace/entities/listing/ui';

/** The shape of the page while it loads. */
@Component({
  selector: 'listing-condition-report-page-skeleton',
  imports: [ListingSkeleton, Skeleton, SkeletonGroup, TextPipe],
  template: `<entity-listing-skeleton like="row" [count]="1" />
    <ds-skeleton-group [label]="'Loading' | text">
      <ds-skeleton shape="block" ratio="16 / 7" />
      <ds-skeleton [lines]="4" />
    </ds-skeleton-group>`,
  styles: `
    :host {
      display: grid;
      gap: calc(var(--space) * 6);
    }
  `,
})
export class ConditionReportPageSkeleton {}
