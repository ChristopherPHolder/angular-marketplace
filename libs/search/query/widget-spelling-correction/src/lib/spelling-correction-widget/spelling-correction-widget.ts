import { Component, computed } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import {
  injectSearch,
  provideSharedSearch,
} from '@marketplace/core/search/data-access';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Link } from '@marketplace/design-system/link';
import { suggestionsFor } from '@marketplace/search/query/data-access';
import { closestTo } from '../closest-to';
import {
  SpellingCorrectionOptions,
  readSpellingCorrectionOptions,
} from '../spelling-correction-options';

const SURE = 2;

/** Offers the word somebody probably meant, when theirs finds nothing. */
@Component({
  selector: 'search-spelling-correction-widget',
  imports: [Link, MarketLink, TextPipe],
  providers: [provideSharedSearch()],
  template: `@if (better()) {
    <h2>
      {{ options.question | text }}
      <a
        dsLink
        coreMarketLink="search/results/results"
        [marketLinkParams]="{ q: better() ?? '' }"
        >{{ better() ?? '' }}</a
      >?
    </h2>
    <p>
      {{
        'Nothing was found for “{what}”.' | text: { what: search.query().text }
      }}
    </p>
  }`,
  styles: `
    :host {
      display: block;
    }
    :host([hidden]) {
      display: none;
    }
    h2,
    p {
      margin: 0;
    }
    h2 {
      font: 600 1.25rem / 1.4 var(--font-heading);
    }
    p {
      color: var(--color-text-muted);
    }
  `,
  host: { '[hidden]': '!better()', role: 'status' },
})
export class SpellingCorrectionWidget {
  private readonly widget = injectWidget<SpellingCorrectionOptions>();
  protected readonly options = readSpellingCorrectionOptions(
    this.widget.options,
  );
  protected readonly search = injectSearch<unknown>();
  /** Whatever starts the same way. Most people get the first letters right. */
  private readonly found = suggestionsFor(() =>
    this.search.result()?.total === 0
      ? this.search.query().text.slice(0, SURE)
      : '',
  );
  protected readonly better = computed(() =>
    this.found.hasValue()
      ? closestTo(this.search.query().text, this.found.value() ?? [])
      : undefined,
  );
}
