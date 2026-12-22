import { Directive, ElementRef, computed, inject } from '@angular/core';
import { Router } from '@angular/router';
import { MarketStore } from '@marketplace/core/configuration/util';
import { marketUrl } from '@marketplace/core/navigation/util';

/**
 * A form that leads to the results. All its fields called `q` are searched for
 * together. It is a real form with an address, so it already works while the
 * page is still loading.
 */
@Directive({
  selector: 'form[blocksHeroesSearching]',
  host: {
    role: 'search',
    method: 'get',
    '[attr.action]': 'address()',
    '(submit)': 'search($event)',
  },
})
export class HeroesSearching {
  private readonly router = inject(Router);
  private readonly market = inject(MarketStore);
  private readonly form = inject<ElementRef<HTMLFormElement>>(ElementRef);

  protected readonly address = computed(() =>
    marketUrl(this.market.configuration().market, 'search/results'),
  );

  protected async search(event: Event): Promise<void> {
    event.preventDefault();
    const words = [
      ...this.form.nativeElement.querySelectorAll<
        HTMLInputElement | HTMLSelectElement
      >('[name=q]'),
    ]
      .map(({ value }) => value.trim())
      .filter(Boolean)
      .join(' ');
    await this.router.navigate([this.address()], {
      queryParams: words ? { q: words } : {},
    });
  }
}
