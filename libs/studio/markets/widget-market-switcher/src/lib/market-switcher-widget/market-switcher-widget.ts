import { Component, computed, inject } from '@angular/core';
import { Router } from '@angular/router';
import { MarketStore } from '@marketplace/core/configuration/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { FormField } from '@marketplace/design-system/form-field';
import { Select } from '@marketplace/design-system/select';
import { MarketsStore } from '@marketplace/studio/markets/data-access';

/** The other markets, one step away from the page somebody is on. */
@Component({
  selector: 'studio-market-switcher-widget',
  imports: [FormField, Select, TextPipe],
  template: `<ds-form-field [label]="'Market' | text">
    <select dsSelect [value]="current()" (valueChange)="go($event)">
      @for (
        market of markets.hasValue() ? markets.value() : [];
        track market.market
      ) {
        <option [value]="market.market">{{ market.name }}</option>
      } @empty {
        <option [value]="current()">{{ store.configuration().name }}</option>
      }
    </select>
  </ds-form-field>`,
  styles: `
    :host {
      display: block;
    }
  `,
})
export class MarketSwitcherWidget {
  private readonly router = inject(Router);
  protected readonly store = inject(MarketStore);
  protected readonly current = computed(
    () => this.store.configuration().market,
  );
  protected readonly markets = inject(MarketsStore).markets();

  /** The same page of the other market. What it is about stays behind. */
  protected go(market: string): void {
    if (market === this.current()) return;
    const [, ...page] = this.router.url.split(/[?#]/)[0].split('/').slice(1);
    this.router.navigate(['/', market, ...page]);
  }
}
