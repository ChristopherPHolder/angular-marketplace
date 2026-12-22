import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute } from '@angular/router';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { fromSearchParams } from '@marketplace/core/search/util';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import {
  QueryStore,
  suggestionsFor,
} from '@marketplace/search/query/data-access';
import {
  SuggestionsOptions,
  readSuggestionsOptions,
} from '../suggestions-options';
import { SuggestionsSkeleton } from '../suggestions-skeleton/suggestions-skeleton';
import { SuggestionsText } from '../suggestions-text/suggestions-text';
import { SuggestionsWithImages } from '../suggestions-with-images/suggestions-with-images';

/**
 * What to look for next: what others search that begins like it, and where
 * most is happening.
 */
@Component({
  selector: 'search-suggestions-widget',
  imports: [
    EmptyState,
    ErrorMessage,
    SuggestionsSkeleton,
    SuggestionsText,
    SuggestionsWithImages,
    TextPipe,
  ],
  templateUrl: './suggestions-widget.html',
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
  `,
  host: {
    '[hidden]': `options.whenEmpty === 'hide' && ((categories.hasValue() && !words().length && !categories.value().items.length))`,
  },
})
export class SuggestionsWidget {
  private readonly widget = injectWidget<SuggestionsOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(QueryStore);
  private readonly params = toSignal(inject(ActivatedRoute).queryParams, {
    requireSync: true,
  });
  protected readonly text = computed(
    () => fromSearchParams(this.params()).text,
  );
  protected readonly design = this.widget.design ?? 'text';
  protected readonly options = readSuggestionsOptions(this.widget.options);
  protected readonly categories = this.store.list(() =>
    this.text()
      ? { text: this.text(), pageSize: this.options.count }
      : {
          sort: '-listings',
          filters: { status: 'visible' },
          pageSize: this.options.count,
        },
  );
  private readonly found = suggestionsFor(this.text);
  protected readonly words = computed(() =>
    this.found.hasValue() ? (this.found.value() ?? []) : [],
  );
}
