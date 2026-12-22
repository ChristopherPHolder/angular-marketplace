import {
  Component,
  ElementRef,
  computed,
  inject,
  input,
  viewChild,
} from '@angular/core';
import { Router } from '@angular/router';
import { MarketStore } from '@marketplace/core/configuration/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { marketUrl } from '@marketplace/core/navigation/util';
import { Icon } from '@marketplace/design-system/icon';

/**
 * One large field to search the market with. It is a real form with an
 * address, so it already works while the page is still loading.
 */
@Component({
  selector: 'blocks-block-search',
  imports: [Icon, TextPipe],
  template: `<form
    role="search"
    method="get"
    [action]="address()"
    (submit)="search($event)"
  >
    <ds-icon name="search" [size]="22" />
    <input
      #words
      type="search"
      name="q"
      enterkeyhint="search"
      autocomplete="off"
      [placeholder]="placeholder() | text"
      [attr.aria-label]="'Search' | text"
    />
    <button type="submit">
      <span>{{ 'Search' | text }}</span
      ><ds-icon name="arrow-right" />
    </button>
  </form>`,
  styleUrl: './block-search.scss',
})
export class BlockSearch {
  private readonly router = inject(Router);
  private readonly market = inject(MarketStore);
  private readonly words =
    viewChild.required<ElementRef<HTMLInputElement>>('words');

  readonly placeholder = input('What are you looking for?');

  protected readonly address = computed(() =>
    marketUrl(this.market.configuration().market, 'search/results'),
  );

  protected async search(event: Event): Promise<void> {
    event.preventDefault();
    const words = this.words().nativeElement.value.trim();
    await this.router.navigate([this.address()], {
      queryParams: words ? { q: words } : {},
    });
  }
}
