import { Component, computed, input } from '@angular/core';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { List, ListItem, ListItemLink } from '@marketplace/design-system/list';
import { Order } from '@marketplace/entities/order/model';

/** For pages about one order, opened without one: “Which order is it about?” */
@Component({
  selector: 'entity-order-choice',
  imports: [DatePipe, List, ListItem, ListItemLink, MarketLink, TextPipe],
  template: `<h2>{{ 'Which order is it about?' | text }}</h2>
    <ds-list>
      @for (choice of choices(); track choice.id) {
        <ds-list-item>
          <a
            dsListItemLink
            [coreMarketLink]="path()"
            [marketLinkParams]="{ orderId: choice.id }"
            >{{ choice.names }}</a
          >
          <span slot="detail">{{
            (choice.until
              ? '{number} from {seller}, until {day}'
              : '{number} from {seller}, {day}'
            )
              | text
                : {
                    number: choice.number,
                    seller: choice.seller,
                    day: choice.until ?? choice.placedAt | date,
                  }
          }}</span>
        </ds-list-item>
      }
    </ds-list>`,
  styles: `
    h2 {
      margin: 0 0 calc(var(--space) * 3);
      font: 600 1.25rem / 1.3 var(--font-heading);
    }
  `,
})
export class OrderChoice {
  readonly orders = input.required<readonly Order[]>();
  /** The page that goes on with it, within the market. It gets `?orderId=`. */
  readonly path = input.required<string>();
  /** The last day something can still be done, where there is one. */
  readonly until = input<(order: Order) => string | undefined>();

  protected readonly choices = computed(() =>
    this.orders().map((order) => ({
      id: order.id,
      number: order.number,
      seller: order.sellerName,
      placedAt: order.placedAt,
      until: this.until()?.(order),
      names: order.lines.map(({ listingName }) => listingName).join(', '),
    })),
  );
}
