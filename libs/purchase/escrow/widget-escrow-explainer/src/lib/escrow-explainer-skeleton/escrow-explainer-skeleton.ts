import { Component } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Skeleton, SkeletonGroup } from '@marketplace/design-system/skeleton';

/** Keeps the place free while the rest loads. */
@Component({
  selector: 'purchase-escrow-explainer-skeleton',
  imports: [Skeleton, SkeletonGroup, TextPipe],
  template: `<ds-skeleton-group [label]="'Loading' | text">
    @for (row of [1, 2, 3, 4]; track row) {
      <div class="row">
        <ds-skeleton shape="block" width="4rem" height="3rem" />
        <ds-skeleton [lines]="2" />
      </div>
    }
  </ds-skeleton-group>`,
  styles: `
    .row {
      display: grid;
      grid-template-columns: auto 1fr;
      gap: calc(var(--space) * 3);
      align-items: center;
      margin-block-end: calc(var(--space) * 3);
    }
  `,
})
export class EscrowExplainerSkeleton {}
