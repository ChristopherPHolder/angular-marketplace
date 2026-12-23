import { Component, input } from '@angular/core';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Icon } from '@marketplace/design-system/icon';
import { Case } from '@marketplace/entities/case/model';
import { CaseTitlePipe } from '@marketplace/entities/case/ui';

/** Tells one of the cases from the others, and what it says. */
@Component({
  selector: 'seller-relations-seller-warnings-page-item',
  imports: [CaseTitlePipe, Icon, MarketLink],
  template: `<span class="mark"><ds-icon name="help" [size]="20" /></span>
    <div>
      <a
        class="title"
        [coreMarketLink]="
          'seller-relations/interventions/seller-warning/' + supportCase().id
        "
        >{{ supportCase() | caseTitle }}</a
      >
      <small>
        <span>{{ supportCase().openedByName }}</span>
        @if (supportCase().assigneeId) {
          <span>{{ supportCase().assigneeName }}</span>
        }
      </small>
      <p>{{ supportCase().text }}</p>
    </div>`,
  styles: `
    :host {
      display: grid;
      grid-template-columns: auto 1fr;
      align-items: start;
      gap: calc(var(--space) * 3);
      text-align: start;
    }
    .mark {
      inline-size: 3rem;
      aspect-ratio: 1;
      border-radius: var(--radius);
      overflow: hidden;
    }
    .mark {
      display: grid;
      place-content: center;
      background: color-mix(in srgb, var(--color-primary) 12%, transparent);
      color: var(--color-primary);
    }
    .title {
      color: inherit;
      font-weight: 600;
    }
    small {
      display: flex;
      flex-wrap: wrap;
      column-gap: calc(var(--space) * 3);
      color: var(--color-text-muted);
    }
    small a {
      color: inherit;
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
export class SellerWarningsPageItem {
  readonly supportCase = input.required<Case>();
}
