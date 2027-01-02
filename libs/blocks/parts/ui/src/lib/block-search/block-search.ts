import {
  Component,
  booleanAttribute,
  computed,
  inject,
  input,
} from '@angular/core';
import { Router } from '@angular/router';
import { MarketStore } from '@marketplace/core/configuration/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { marketUrl } from '@marketplace/core/navigation/util';
import { toSearchParams } from '@marketplace/core/search/util';
import { Icon } from '@marketplace/design-system/icon';
import { Select, SelectOption } from '@marketplace/design-system/select';

interface Ask {
  /** As in the address: `f.brand`. */
  readonly param: string;
  readonly label: string;
  readonly options: readonly SelectOption[];
}

/**
 * One large field to search the market with, a few questions to pick answers to,
 * or both. It is a real form with an address, so it already works while the page is
 * still loading.
 */
@Component({
  selector: 'blocks-block-search',
  imports: [Icon, Select, TextPipe],
  template: `<form
    role="search"
    method="get"
    [class.asking]="questions().length"
    [class.both]="questions().length && withWords()"
    [class.with-icon]="withIcon()"
    [action]="address()"
    (submit)="search($event)"
  >
    @if (withWords() || !questions().length) {
      <label>
        <ds-icon name="search" [size]="22" />
        <input
          type="search"
          name="q"
          enterkeyhint="search"
          autocomplete="off"
          [placeholder]="placeholder() | text"
          [attr.aria-label]="'Search' | text"
        />
      </label>
    }
    @for (ask of questions(); track ask.param) {
      <select
        dsSelect
        [size]="'large'"
        [name]="ask.param"
        [attr.aria-label]="ask.label"
        [placeholder]="ask.label"
        [options]="ask.options"
      ></select>
    }
    <button type="submit">
      <span>{{ 'Search' | text }}</span
      ><ds-icon [name]="withIcon() ? 'search' : 'arrow-right'" />
    </button>
  </form>`,
  styleUrl: './block-search.scss',
})
export class BlockSearch {
  private readonly router = inject(Router);
  private readonly market = inject(MarketStore);

  readonly placeholder = input('What are you looking for?');
  /** Questions of the catalog by name. Those without choices are left out. */
  readonly asks = input<readonly string[]>([]);
  /** The field as well, where there are questions. */
  readonly withWords = input(false, { transform: booleanAttribute });
  /** The button shows a magnifying glass instead of its word. */
  readonly withIcon = input(false, { transform: booleanAttribute });

  protected readonly address = computed(() =>
    marketUrl(this.market.configuration().market, 'search/results'),
  );
  protected readonly questions = computed<readonly Ask[]>(() =>
    this.asks().flatMap((name) => this.questionAbout(name) ?? []),
  );

  protected async search(event: Event): Promise<void> {
    event.preventDefault();
    const answers = [...new FormData(event.target as HTMLFormElement)]
      .map(([name, value]) => [name, String(value).trim()])
      .filter(([, value]) => value);
    await this.router.navigate([this.address()], {
      queryParams: Object.fromEntries(answers),
    });
  }

  /** Several kinds of listing may ask the same, each with choices of its own. */
  private questionAbout(name: string): Ask | undefined {
    const same = Object.values(this.market.configuration().catalog)
      .flatMap(({ attributes }) => attributes)
      .filter((one) => one.name === name && one.options?.length);
    if (!same.length) return undefined;
    const choices = new Set(same.flatMap(({ options = [] }) => options));
    const param = `f.${name}`;
    return {
      param,
      label: same[0].label,
      options: [...choices].map((label) => ({
        value: toSearchParams({
          text: '',
          filters: { [name]: [label] },
          sort: '',
          page: 1,
        })[param],
        label,
      })),
    };
  }
}
