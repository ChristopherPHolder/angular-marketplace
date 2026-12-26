import { Component, input } from '@angular/core';
import { KindCard } from '@marketplace/core/kinds/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Claim } from '@marketplace/entities/claim/model';
import { CLAIM_VIEWS } from '@marketplace/entities/claim/ui';

/** Claims that are in the same situation. Not there without any. */
@Component({
  selector: 'orders-claims-group',
  imports: [KindCard, TextPipe],
  template: `@if (claims().length) {
    <h2>{{ heading() | text }}</h2>
    <ul>
      @for (claim of claims(); track claim.id) {
        <li>
          <core-kind-card
            [views]="claimViews"
            [one]="claim"
            [link]="'orders/claims/claim/' + claim.id"
          />
        </li>
      }
    </ul>
  }`,
  styles: `
    h2 {
      margin: calc(var(--space) * 8) 0 calc(var(--space) * 3);
      font: 600 1.25rem / 1.3 var(--font-heading);
    }
    ul {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(min(100%, 22rem), 1fr));
      gap: calc(var(--space) * 4);
      margin: 0;
      padding: 0;
      list-style: none;
    }
  `,
})
export class ClaimsGroup {
  protected readonly claimViews = CLAIM_VIEWS;
  readonly heading = input.required<string>();
  readonly claims = input.required<readonly Claim[]>();
}
