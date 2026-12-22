import { Component, inject } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Button } from '@marketplace/design-system/button';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { Icon } from '@marketplace/design-system/icon';
import { Link } from '@marketplace/design-system/link';
import { RecentSearches } from '@marketplace/search/query/data-access';
import {
  RecentSearchesOptions,
  readRecentSearchesOptions,
} from '../recent-searches-options';

/**
 * What somebody looked for lately, to go on from there. It stays in their
 * browser.
 */
@Component({
  selector: 'search-recent-searches-widget',
  imports: [Button, EmptyState, Icon, Link, MarketLink, TextPipe],
  templateUrl: './recent-searches-widget.html',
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
    ul {
      margin: 0;
      padding: 0;
      list-style: none;
    }
    li {
      display: grid;
      grid-template-columns: auto 1fr auto;
      align-items: center;
      gap: calc(var(--space) * 3);
      min-block-size: 44px;
      border-block-end: 1px solid var(--color-border);
    }
    ds-icon {
      color: var(--color-text-muted);
    }
  `,
  host: {
    '[hidden]': `options.whenEmpty === 'hide' && ((recent && !recent.texts().length))`,
  },
})
export class RecentSearchesWidget {
  private readonly widget = injectWidget<RecentSearchesOptions>();
  protected readonly label = this.widget.label;
  protected readonly options = readRecentSearchesOptions(this.widget.options);
  protected readonly recent = inject(RecentSearches);
}
