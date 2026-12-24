import { Component, DOCUMENT, computed, inject } from '@angular/core';
import { Router } from '@angular/router';
import { chosenAttributes, wordsIn } from '@marketplace/core/catalog/util';
import { MarketStore } from '@marketplace/core/configuration/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { marketUrl } from '@marketplace/core/navigation/util';
import { EMPTY_QUERY, toSearchParams } from '@marketplace/core/search/util';
import { injectWidget } from '@marketplace/core/widgets/util';
import {
  Breadcrumb,
  BreadcrumbItem,
} from '@marketplace/design-system/breadcrumb';
import { Button } from '@marketplace/design-system/button';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { Icon } from '@marketplace/design-system/icon';
import { Listing, listingTitle } from '@marketplace/entities/listing/model';
import { shareTargets } from '@marketplace/interactions/sharing';
import { DetailsStore } from '@marketplace/listing/details/data-access';
import { WayBackOptions, readWayBackOptions } from '../way-back-options';

const NAMES = { facebook: 'Facebook', x: 'X', whatsapp: 'WhatsApp' } as const;

/** From the start of the market to this listing, over searches that find more like it. */
@Component({
  selector: 'listing-way-back-widget',
  imports: [Breadcrumb, Button, EmptyState, Icon, TextPipe],
  templateUrl: './way-back-widget.html',
  styleUrl: './way-back-widget.scss',
})
export class WayBackWidget {
  private readonly widget = injectWidget<WayBackOptions>();
  private readonly store = inject(DetailsStore);
  private readonly market = inject(MarketStore).configuration;
  private readonly texts = inject(Texts);
  private readonly router = inject(Router);
  private readonly document = inject(DOCUMENT);
  protected readonly listingId = this.widget.context['listingId'];
  protected readonly options = readWayBackOptions(this.widget.options);
  private readonly listing = this.store.one(() => this.listingId);
  protected readonly steps = computed((): readonly BreadcrumbItem[] => {
    const start = [
      { label: this.texts.text('Home'), link: this.to('') },
      { label: this.texts.text('Results'), link: this.to('search/results') },
    ];
    const listing = this.listing.hasValue() ? this.listing.value() : undefined;
    return listing
      ? [...start, ...this.stepsTo(listing), { label: listingTitle(listing) }]
      : start;
  });
  protected readonly targets = computed(() => {
    const listing = this.listing.hasValue() ? this.listing.value() : undefined;
    const title = listing ? listingTitle(listing) : '';
    const all = shareTargets({ title, url: this.document.location.href });
    return this.options.share.flatMap((name) =>
      all
        .filter((target) => target.name === name)
        .map(({ url }) => ({ name, url, label: NAMES[name] })),
    );
  });

  private stepsTo({ type, attributes }: Listing): readonly BreadcrumbItem[] {
    const known = this.market().catalog[type];
    if (!known) return [];
    let filters: Readonly<Record<string, readonly string[]>> = { type: [type] };
    const steps = [
      { label: this.texts.text(known.label), link: this.find(filters) },
    ];
    const wanted = this.options.attributes;
    for (const { attribute, value } of chosenAttributes(
      known,
      attributes,
      wanted,
    )) {
      const words = wordsIn(value);
      filters = { ...filters, [attribute.name]: words };
      const label = words.map((word) => this.texts.text(word)).join(', ');
      steps.push({ label, link: this.find(filters) });
    }
    return steps;
  }

  private find(filters: Readonly<Record<string, readonly string[]>>) {
    return this.to(
      'search/results',
      toSearchParams({ ...EMPTY_QUERY, filters }),
    );
  }

  private to(path: string, queryParams: Readonly<Record<string, string>> = {}) {
    const { market } = this.market();
    return this.router.createUrlTree([marketUrl(market, path)], {
      queryParams,
    });
  }
}
