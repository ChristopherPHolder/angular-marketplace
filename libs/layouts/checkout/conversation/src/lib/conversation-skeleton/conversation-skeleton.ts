import { Component } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Skeleton, SkeletonGroup } from '@marketplace/design-system/skeleton';

/** Stands in for the layout while it loads, so nothing jumps when it arrives. */
@Component({
  selector: 'layout-checkout-conversation-skeleton',
  imports: [Skeleton, SkeletonGroup, TextPipe],
  template: `
    <ds-skeleton-group [label]="'Loading the page' | text">
      <div>
        <ds-skeleton class="says" shape="block" />
        <ds-skeleton class="order" shape="block" />
        <ds-skeleton class="answer" shape="block" />
      </div>
    </ds-skeleton-group>
  `,
  styleUrl: './conversation-skeleton.scss',
})
export class ConversationSkeleton {}
