import { Component, computed, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { Link } from '@marketplace/design-system/link';
import { LoadingState } from '@marketplace/design-system/skeleton';
import {
  GuidesStore,
  injectGuideAddress,
} from '@marketplace/discovery/guides/data-access';
import { GuideCard, GuideRow } from '@marketplace/entities/guide/ui';
import { RelatedGuidesMagazine } from '../related-guides-magazine/related-guides-magazine';
import {
  RelatedGuidesOptions,
  readRelatedGuidesOptions,
} from '../related-guides-options';
import { RelatedGuidesPanel } from '../related-guides-panel/related-guides-panel';

/** More to read, the most read or the newest first. */
@Component({
  selector: 'discovery-related-guides-widget',
  imports: [
    Arrangement,
    Each,
    EmptyState,
    ErrorMessage,
    GuideCard,
    GuideRow,
    Link,
    LoadingState,
    MarketLink,
    RelatedGuidesMagazine,
    RelatedGuidesPanel,
    TextPipe,
  ],
  templateUrl: './related-guides-widget.html',
  styles: `
    :host {
      display: block;
      container-type: inline-size;
    }
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.375rem / 1.3 var(--font-heading);
      text-wrap: balance;
    }
    :host(.framed) {
      padding: calc(var(--space) * 5) calc(var(--space) * 6);
      border: 1px solid var(--color-border);
      border-radius: var(--radius);
      background: var(--color-surface);

      h2 {
        font-size: 1rem;
      }
    }
    a[dsLink] {
      display: inline-block;
      margin-block-start: calc(var(--space) * 4);
    }
  `,
  host: {
    '[hidden]': 'isHidden()',
    '[class.framed]': "design === 'panel'",
  },
})
export class RelatedGuidesWidget {
  private readonly widget = injectWidget<RelatedGuidesOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(GuidesStore);
  protected readonly design = this.widget.design ?? 'rows';
  protected readonly options = readRelatedGuidesOptions(this.widget.options);
  private readonly open =
    this.design === 'panel' ? undefined : this.widget.context['guideId'];
  protected readonly address = injectGuideAddress(this.options.count);
  protected readonly guides = this.store.list(() => ({
    ...(this.options.found && this.address.request()),
    ...(!this.options.found && { filters: { status: 'published' } }),
    sort: this.options.order === 'newest first' ? '-publishedAt' : '-views',
    pageSize: this.options.count + (this.open ? 1 : 0),
  }));
  /** Without the one somebody is reading. The popular ones in a panel stay as they are. */
  protected readonly others = computed(() =>
    (this.guides.hasValue() ? this.guides.value().items : [])
      .filter(({ id }) => id !== this.open)
      .slice(0, this.options.count),
  );
  /** Who looked for something hears that there is nothing. */
  protected readonly isHidden = computed(
    () =>
      this.options.whenEmpty === 'hide' &&
      !(this.options.found && this.address.isNarrowed()) &&
      this.guides.hasValue() &&
      !this.others().length,
  );
}
