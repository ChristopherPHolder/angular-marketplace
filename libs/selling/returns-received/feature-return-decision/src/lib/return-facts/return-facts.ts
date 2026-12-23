import { Component, computed, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Icon, IconName } from '@marketplace/design-system/icon';
import { Claim } from '@marketplace/entities/claim/model';
import { Order } from '@marketplace/entities/order/model';
import { Shipment } from '@marketplace/entities/shipment/model';
import {
  ClaimFact,
  claimFacts,
} from '@marketplace/selling/returns-received/util';

const ICONS: Readonly<Record<ClaimFact['speaksFor'], IconName>> = {
  buyer: 'user',
  seller: 'store',
  nobody: 'info',
};
const SIDES: Readonly<Record<ClaimFact['speaksFor'], string>> = {
  buyer: 'Speaks for the buyer',
  seller: 'Speaks for you',
  nobody: 'Good to know',
};

/** What we know for sure about a claim, and for whom it speaks. */
@Component({
  selector: 'selling-return-facts',
  imports: [Icon, TextPipe],
  template: `<h2>{{ 'What we know' | text }}</h2>
    <ul>
      @for (fact of facts(); track fact.text) {
        <li [class]="fact.speaksFor">
          <ds-icon
            [name]="icons[fact.speaksFor]"
            [label]="sides[fact.speaksFor] | text"
          />
          {{ fact.text | text: fact.values }}
        </li>
      } @empty {
        <li>{{ 'Only what the buyer wrote.' | text }}</li>
      }
    </ul>`,
  styles: `
    h2 {
      margin: 0 0 calc(var(--space) * 3);
      font: 600 1.25rem / 1.3 var(--font-heading);
    }
    ul {
      display: grid;
      gap: calc(var(--space) * 3);
      margin: 0;
      padding: 0;
      list-style: none;
    }
    li {
      display: flex;
      align-items: start;
      gap: calc(var(--space) * 3);
    }
    ds-icon {
      flex: none;
      color: var(--color-text-muted);
    }
    .buyer ds-icon {
      color: var(--color-warning);
    }
    .seller ds-icon {
      color: var(--color-success);
    }
  `,
})
export class ReturnFacts {
  readonly claim = input.required<Claim>();
  readonly order = input<Order>();
  readonly shipments = input<readonly Shipment[]>([]);

  protected readonly icons = ICONS;
  protected readonly sides = SIDES;
  protected readonly facts = computed(() =>
    claimFacts(this.claim(), {
      order: this.order(),
      shipments: this.shipments(),
    }),
  );
}
