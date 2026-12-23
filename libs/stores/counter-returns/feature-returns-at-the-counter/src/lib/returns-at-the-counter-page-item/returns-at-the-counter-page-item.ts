import { Component, input } from '@angular/core';
import { Image } from '@marketplace/design-system/image';
import { Claim } from '@marketplace/entities/claim/model';
import { ClaimTitlePipe } from '@marketplace/entities/claim/ui';

/** Tells one of the claims from the others, and what it says. */
@Component({
  selector: 'stores-returns-at-the-counter-page-item',
  imports: [ClaimTitlePipe, Image],
  template: `<ds-image [src]="claim().evidence[0]?.src" alt="" />
    <div>
      <strong>{{ claim() | claimTitle }}</strong>
      <small>
        <span>{{ claim().orderName }}</span>
        <span>{{ claim().openedByName }}</span>
      </small>
      <p>{{ claim().description }}</p>
    </div>`,
  styles: `
    :host {
      display: grid;
      grid-template-columns: auto 1fr;
      align-items: start;
      gap: calc(var(--space) * 3);
      text-align: start;
    }
    ds-image {
      inline-size: 3rem;
      aspect-ratio: 1;
      border-radius: var(--radius);
      overflow: hidden;
    }
    strong {
      color: inherit;
      font-weight: 600;
    }
    small {
      display: flex;
      flex-wrap: wrap;
      column-gap: calc(var(--space) * 3);
      color: var(--color-text-muted);
    }
    p {
      display: -webkit-box;
      max-inline-size: 60ch;
      margin: var(--space) 0 0;
      overflow: hidden;
      -webkit-box-orient: vertical;
      -webkit-line-clamp: 2;
    }
  `,
})
export class ReturnsAtTheCounterPageItem {
  readonly claim = input.required<Claim>();
}
