import { Component, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Icon } from '@marketplace/design-system/icon';
import { Image } from '@marketplace/design-system/image';
import { Collection } from '@marketplace/entities/collection/model';
import {
  CollectionHighlight,
  CollectionLabel,
  CollectionTitlePipe,
} from '@marketplace/entities/collection/ui';

/** What it is, and what can be done about it. */
@Component({
  selector: 'discovery-collection-page-heading',
  imports: [
    CollectionHighlight,
    CollectionLabel,
    CollectionTitlePipe,
    Icon,
    Image,
    MarketLink,
    TextPipe,
  ],
  templateUrl: './collection-page-heading.html',
  styles: `
    :host {
      display: grid;
      justify-items: start;
      gap: calc(var(--space) * 3);
      container-type: inline-size;
    }
    .back {
      display: inline-flex;
      align-items: center;
      gap: calc(var(--space) * 2);
      min-block-size: 24px;
      color: var(--color-text-muted);
      font-size: 0.875rem;
    }
    .cover {
      display: block;
      inline-size: 100%;
      overflow: clip;
      border-radius: var(--radius);
    }
    .names,
    .actions {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: calc(var(--space) * 3);
    }
    h1 {
      margin: 0;
      font: 700 clamp(1.5rem, 6cqi, 2.25rem) / 1.2 var(--font-heading);
      overflow-wrap: anywhere;
      text-wrap: balance;
    }
    .actions {
      margin-block-start: calc(var(--space) * 2);
    }
  `,
})
export class CollectionPageHeading {
  readonly collection = input.required<Collection>();
}
