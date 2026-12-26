import { Component } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import {
  injectSearch,
  provideSharedSearch,
} from '@marketplace/core/search/data-access';
import { SaveSearch } from '@marketplace/core/search/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import {
  SaveThisSearchOptions,
  readSaveThisSearchOptions,
} from '../save-this-search-options';

/** Keeps what somebody is looking for, filters included. Not there while they look at everything. */
@Component({
  selector: 'search-save-this-search-widget',
  imports: [SaveSearch, TextPipe],
  providers: [provideSharedSearch()],
  template: `<core-save-search
      wide
      variant="primary"
      size="large"
      [label]="options.title"
      [search]="search.asked()"
    />
    <p>{{ options.text | text }}</p>`,
  styles: `
    :host {
      display: block;
      max-inline-size: 28rem;
    }
    :host([hidden]) {
      display: none;
    }
    p {
      margin: calc(var(--space) * 2) 0 0;
      color: var(--color-text-muted);
      font-size: 0.875rem;
      text-align: center;
    }
  `,
  host: { '[hidden]': '!search.asked()' },
})
export class SaveThisSearchWidget {
  private readonly widget = injectWidget<SaveThisSearchOptions>();
  protected readonly options = readSaveThisSearchOptions(this.widget.options);
  protected readonly search = injectSearch<unknown>();
}
