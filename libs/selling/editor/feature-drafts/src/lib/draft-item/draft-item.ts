import { Component, input, output, signal } from '@angular/core';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Badge } from '@marketplace/design-system/badge';
import { Button } from '@marketplace/design-system/button';
import { Card } from '@marketplace/design-system/card';
import { Progress } from '@marketplace/design-system/progress';
import { Listing } from '@marketplace/entities/listing/model';
import { ListingPicture } from '@marketplace/entities/listing/ui';
import { Readiness } from '@marketplace/selling/editor/util';

/** One draft: how far it is, the next thing to do, and the way on. */
@Component({
  selector: 'selling-draft-item',
  imports: [
    Badge,
    Button,
    Card,
    DatePipe,
    ListingPicture,
    MarketLink,
    Progress,
    TextPipe,
  ],
  template: `<ds-card>
    <div class="draft">
      <entity-listing-picture plain ratio="1" [listing]="listing()" />
      <div class="about">
        <h2>{{ listing().title || ('Without a name' | text) }}</h2>
        @if (listing().status === 'rejected') {
          <ds-badge tone="warning">{{ 'Came back from us' | text }}</ds-badge>
        }
        <p>
          {{ 'Started on {day}' | text: { day: listing().publishedAt | date } }}
        </p>
        <ds-progress
          [label]="'How good your listing is' | text"
          [value]="readiness().score"
          [valueText]="'{score} of 100' | text: { score: readiness().score }"
          [tone]="readiness().canPublish ? 'success' : 'warning'"
        />
        @if (readiness().hints[0]; as hint) {
          <p>
            {{
              'Next: {step}' | text: { step: (hint.text | text: hint.values) }
            }}
          </p>
        }
      </div>
      <div class="buttons">
        <a
          dsButton
          variant="secondary"
          [coreMarketLink]="'selling/editor/edit-a-listing/' + listing().id"
          [attr.aria-label]="
            'Go on with {title}'
              | text: { title: listing().title || ('Without a name' | text) }
          "
          >{{ 'Go on' | text }}</a
        >
        @if (readiness().canPublish) {
          <button
            dsButton
            type="button"
            [disabled]="busy()"
            (click)="handedIn.emit()"
          >
            {{ 'Put it up for sale' | text }}
          </button>
        }
        @if (isSure()) {
          <button
            dsButton
            variant="danger"
            type="button"
            [disabled]="busy()"
            (click)="removed.emit()"
          >
            {{ 'Yes, delete it' | text }}
          </button>
        } @else {
          <button
            dsButton
            variant="ghost"
            type="button"
            (click)="isSure.set(true)"
          >
            {{ 'Delete' | text }}
          </button>
        }
      </div>
    </div>
  </ds-card>`,
  styles: `
    :host {
      display: block;
      container-type: inline-size;
    }
    .draft {
      display: grid;
      grid-template-columns: 5rem minmax(0, 1fr);
      gap: calc(var(--space) * 4);
    }
    .about {
      display: grid;
      gap: calc(var(--space) * 2);
      justify-items: start;
    }
    ds-progress {
      inline-size: 100%;
      max-inline-size: 20rem;
    }
    h2,
    p {
      margin: 0;
    }
    h2 {
      font: 600 1.125rem/1.3 var(--font-heading);
      overflow-wrap: anywhere;
    }
    p {
      color: var(--color-text-muted);
    }
    .buttons {
      display: flex;
      flex-wrap: wrap;
      grid-column: 1 / -1;
      gap: calc(var(--space) * 2);
      align-content: start;
    }
    @container (inline-size > 44rem) {
      .draft {
        grid-template-columns: 7rem minmax(0, 1fr) auto;
      }
      .buttons {
        flex-direction: column;
        grid-column: auto;
      }
    }
  `,
})
export class DraftItem {
  readonly listing = input.required<Listing>();
  readonly readiness = input.required<Readiness>();
  readonly busy = input(false);

  readonly handedIn = output<void>();
  readonly removed = output<void>();

  /** Nobody gets it back, so it takes two presses. */
  protected readonly isSure = signal(false);
}
