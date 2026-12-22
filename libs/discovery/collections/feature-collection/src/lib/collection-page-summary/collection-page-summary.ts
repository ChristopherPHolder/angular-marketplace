import { Component, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Card } from '@marketplace/design-system/card';
import { Collection } from '@marketplace/entities/collection/model';
import { CollectionSummary } from '@marketplace/entities/collection/ui';

/** The facts, beside the page or below it where there is little room. */
@Component({
  selector: 'discovery-collection-page-summary',
  imports: [Card, CollectionSummary, TextPipe],
  template: `<ds-card>
    <h2>{{ 'At a glance' | text }}</h2>
    <entity-collection-summary [collection]="collection()" />
  </ds-card>`,
  styles: `
    h2 {
      margin: 0 0 calc(var(--space) * 3);
      font-family: var(--font-heading);
      font-size: 1.125rem;
    }
  `,
})
export class CollectionPageSummary {
  readonly collection = input.required<Collection>();
}
