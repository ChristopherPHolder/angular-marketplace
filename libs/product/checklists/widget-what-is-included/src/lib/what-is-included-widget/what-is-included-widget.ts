import { Component, computed } from '@angular/core';
import { AmountPipe, TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Icon } from '@marketplace/design-system/icon';
import { Link } from '@marketplace/design-system/link';
import { Progress } from '@marketplace/design-system/progress';
import { injectListing } from '@marketplace/product/basics/data-access';
import { Frame } from '@marketplace/product/basics/ui';
import { unpack } from '../unpack';
import { WHAT_IS_INCLUDED } from '../what-is-included-options';

/** What comes along and what doesn't, also what the seller forgot to mention. */
@Component({
  selector: 'product-what-is-included-widget',
  imports: [AmountPipe, Frame, Icon, Link, MarketLink, Progress, TextPipe],
  templateUrl: './what-is-included-widget.html',
  styleUrl: './what-is-included-widget.scss',
  host: { '[hidden]': 'listing.isHidden()' },
})
export class WhatIsIncludedWidget {
  protected readonly options = WHAT_IS_INCLUDED.read(injectWidget().options);
  /** A seller who said nothing about it didn't forget the charger. */
  protected readonly listing = injectListing(this.options.whenEmpty, () =>
    Boolean(this.lines().lines.length || this.words().length),
  );

  private readonly lines = computed(() =>
    this.listing.lines(this.options.field),
  );
  private readonly words = computed(() =>
    this.lines().columns.length ? [] : this.listing.texts(this.options.field),
  );
  protected readonly parts = computed(() =>
    unpack(this.lines(), this.words(), this.options.expected),
  );
  protected readonly share = computed(() => {
    const { included, missing } = this.parts();
    const all = included.length + missing.length;
    return { all, percent: Math.floor((included.length / all) * 100) };
  });
}
