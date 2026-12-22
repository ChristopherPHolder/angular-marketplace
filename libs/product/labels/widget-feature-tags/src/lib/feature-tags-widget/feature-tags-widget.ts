import { Component, computed, signal } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Icon } from '@marketplace/design-system/icon';
import { injectListing } from '@marketplace/product/basics/data-access';
import { Frame } from '@marketplace/product/basics/ui';
import { FEATURE_TAGS } from '../feature-tags-options';

/** What it can do, in words. One that needs explaining says more when pressed. */
@Component({
  selector: 'product-feature-tags-widget',
  imports: [Frame, Icon, TextPipe],
  templateUrl: './feature-tags-widget.html',
  styleUrl: './feature-tags-widget.scss',
  host: { '[hidden]': 'listing.isHidden()' },
})
export class FeatureTagsWidget {
  protected readonly options = FEATURE_TAGS.read(injectWidget().options);
  protected readonly listing = injectListing(
    this.options.whenEmpty,
    () => this.listing.texts(this.options.field).length > 0,
  );

  private readonly features = computed(() => {
    const { known, showsMissing, field } = this.options;
    const has = this.listing.texts(field);
    const missing = showsMissing
      ? known.map(({ name }) => name).filter((name) => !has.includes(name))
      : [];
    return [...has, ...missing].map((name) => {
      const { means = '', group = '' } =
        known.find((one) => one.name === name) ?? {};
      return { name, means, group, isThere: has.includes(name) };
    });
  });
  /** In the order the market knows them, with the rest at the end. */
  protected readonly groups = computed(() => {
    const names = this.options.known.map(({ group }) => group).filter(Boolean);
    return [...new Set([...names, ''])].flatMap((name) => {
      const features = this.features().filter(({ group }) => group === name);
      return features.length ? [{ name, features }] : [];
    });
  });

  private readonly opened = signal('');
  protected readonly explained = computed(() =>
    this.features().find(({ name }) => name === this.opened()),
  );

  protected toggle(name: string): void {
    this.opened.update((opened) => (opened === name ? '' : name));
  }
}
