import { Component, computed, input, signal } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Button } from '@marketplace/design-system/button';
import { Icon } from '@marketplace/design-system/icon';
import { Shared, Sharing } from '@marketplace/interactions/sharing';
import { drawCode } from '../link-code';

/** A code to go on with the phone, beside the link. */
@Component({
  selector: 'listing-share-menu-with-a-code-to-scan',
  imports: [Button, Icon, Sharing, TextPipe],
  templateUrl: './share-menu-with-a-code-to-scan.html',
  styles: `
    .code {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: calc(var(--space) * 5);
    }
    .code > div {
      flex: 1 1 12rem;
    }
    svg {
      inline-size: 9rem;
      border-radius: var(--radius);
      background: white;
      fill: black;
      shape-rendering: crispEdges;
    }
    p {
      margin: 0 0 calc(var(--space) * 3);
      text-wrap: pretty;
    }
  `,
})
export class ShareMenuWithACodeToScan {
  readonly shared = input.required<Shared>();

  protected readonly isCopied = signal(false);
  protected readonly squares = computed(() => drawCode(this.shared().url));
  /** One square after the other, each as large as 1. */
  protected readonly path = computed(() =>
    (this.squares() ?? [])
      .flatMap((row, y) =>
        row.map((isDark, x) => (isDark ? `M${x} ${y}h1v1h-1z` : '')),
      )
      .join(''),
  );
}
