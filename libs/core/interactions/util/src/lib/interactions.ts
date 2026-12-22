import { Service, inject, signal } from '@angular/core';
import { MarketStore } from '@marketplace/core/configuration/util';
import { Interaction } from './interaction';

/** Looks up how things respond in this market, on this page. */
@Service()
export class Interactions {
  private readonly market = inject(MarketStore);
  private readonly page = signal<string | undefined>(undefined);

  /** Called when a page opens, because it may have choices of its own. */
  enter(page: string | undefined): void {
    this.page.set(page);
  }

  /** Reactive when read in a template or `computed()`. */
  choice<Choice extends string>(interaction: Interaction<Choice>): Choice {
    const { interactions, pages } = this.market.configuration();
    const page = this.page();
    const chosen =
      pages[page ?? '']?.interactions?.[interaction.name] ??
      interactions[interaction.name];
    return (
      interaction.choices.find((choice) => choice === chosen) ??
      interaction.standard
    );
  }
}
