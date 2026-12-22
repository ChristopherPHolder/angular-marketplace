import { Component } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Skeleton, SkeletonGroup } from '@marketplace/design-system/skeleton';

/** Keeps the place free while the rest loads. */
@Component({
  selector: 'purchase-contract-status-skeleton',
  imports: [Skeleton, SkeletonGroup, TextPipe],
  template: `<ds-skeleton-group [label]="'Loading' | text">
    <ds-skeleton shape="block" ratio="4 / 3" />
    <ds-skeleton [lines]="2" />
  </ds-skeleton-group>`,
})
export class ContractStatusSkeleton {}
