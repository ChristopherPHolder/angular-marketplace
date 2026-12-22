import { Component, computed, inject, input } from '@angular/core';
import { Field } from '@marketplace/core/catalog/ui';
import { groupAttributes } from '@marketplace/core/catalog/util';
import { MarketStore } from '@marketplace/core/configuration/util';
import {
  DatePipe,
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Link } from '@marketplace/design-system/link';
import { Listing } from '@marketplace/entities/listing/model';

/** What helps to decide, without what the page says anyway. */
@Component({
  selector: 'listing-condition-report-page-facts',
  imports: [DatePipe, Field, Link, MarketLink, MoneyPipe, NumberPipe, TextPipe],
  templateUrl: './condition-report-page-facts.html',
  styles: `
    :host {
      display: block;
    }
    :host(:not(:first-child)) {
      margin-block-start: calc(var(--space) * 6);
    }
    h2 {
      margin: 0 0 calc(var(--space) * 2);
      font: 600 1.125rem / 1.3 var(--font-heading);
    }
    dl {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(min(100%, 16rem), 1fr));
      column-gap: calc(var(--space) * 8);
      margin: 0;
    }
    div {
      display: flex;
      justify-content: space-between;
      gap: calc(var(--space) * 4);
      padding-block: calc(var(--space) * 2);
      border-block-end: 1px solid var(--color-border);
    }
    dt {
      color: var(--color-text-muted);
    }
    dd {
      min-inline-size: 0;
      margin: 0;
      overflow-wrap: anywhere;
      text-align: end;
    }
  `,
})
export class ConditionReportPageFacts {
  private readonly market = inject(MarketStore);
  readonly listing = input.required<Listing>();

  /** What the catalog of the market knows about this type of listing. */
  protected readonly details = computed(() => {
    const { type, attributes } = this.listing();
    const known = this.market.configuration().catalog[type];
    return known
      ? groupAttributes(known, attributes).flatMap((group) => group.attributes)
      : [];
  });
}
