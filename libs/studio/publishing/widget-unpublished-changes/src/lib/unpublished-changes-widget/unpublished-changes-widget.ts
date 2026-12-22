import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Card } from '@marketplace/design-system/card';
import { Skeleton } from '@marketplace/design-system/skeleton';
import { PublishingStore } from '@marketplace/studio/publishing/data-access';

/** What waits to be published, by the part of the market, and how many there are. */
@Component({
  selector: 'studio-unpublished-changes-widget',
  imports: [Card, ErrorMessage, MarketLink, Skeleton, TextPipe],
  template: `<ds-card>
    @if (store.changes(); as changes) {
      <h3>
        <strong>{{ changes.length }}</strong>
        {{
          (changes.length === 1 ? 'unpublished change' : 'unpublished changes')
            | text
        }}
      </h3>
      <ul>
        @for (change of changes; track change.section) {
          <li>
            <a [coreMarketLink]="change.path">{{ change.label | text }}</a>
            <small>{{
              '{count} in it' | text: { count: change.lines.length }
            }}</small>
          </li>
        } @empty {
          <li>{{ 'People see everything you changed.' | text }}</li>
        }
      </ul>
      @if (changes.length) {
        <a coreMarketLink="studio/publishing">{{
          'Look and publish' | text
        }}</a>
      }
    } @else if (store.error()) {
      <core-error-message
        message="We couldn’t load the market"
        (retry)="store.reload()"
      />
    } @else {
      <ds-skeleton shape="block" height="120px" />
    }
  </ds-card>`,
  styles: `
    :host {
      display: block;
    }

    h3 {
      margin: 0;
      font-size: 1rem;
    }

    strong {
      font-size: 1.75rem;
    }

    ul {
      display: grid;
      gap: calc(var(--space) * 2);
      margin: 0;
      padding-block: calc(var(--space) * 3);
      padding-inline: 0;
      list-style: none;
    }

    small {
      color: var(--color-text-muted);
    }
  `,
})
export class UnpublishedChangesWidget {
  protected readonly store = inject(PublishingStore);
}
