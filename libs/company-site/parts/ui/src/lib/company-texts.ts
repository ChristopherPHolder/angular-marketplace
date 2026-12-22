import { Service, inject } from '@angular/core';
import { MarketStore } from '@marketplace/core/configuration/util';
import { TextValues, Texts } from '@marketplace/core/localization/util';

/** Texts that may name the company: `Why {company} exists`. */
@Service()
export class CompanyTexts {
  private readonly texts = inject(Texts);
  private readonly market = inject(MarketStore);

  text(english: string, values?: TextValues): string {
    const { name } = this.market.configuration();
    return this.texts.text(english, { company: name, ...values });
  }
}
