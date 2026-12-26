import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute } from '@angular/router';
import { fromSearchParams } from '@marketplace/core/search/util';
import { WidgetFrame } from '@marketplace/core/widgets/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import {
  QueryStore,
  suggestionsFor,
} from '@marketplace/search/query/data-access';
import {
  SuggestionsOptions,
  readSuggestionsOptions,
} from '../suggestions-options';
import { SuggestionsText } from '../suggestions-text/suggestions-text';
import { SuggestionsWithImages } from '../suggestions-with-images/suggestions-with-images';

/**
 * What to look for next: what others search that begins like it, and where
 * most is happening.
 */
@Component({
  selector: 'search-suggestions-widget',
  imports: [SuggestionsText, SuggestionsWithImages, WidgetFrame],
  templateUrl: './suggestions-widget.html',
  styles: `
    :host {
      display: block;
    }
  `,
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
