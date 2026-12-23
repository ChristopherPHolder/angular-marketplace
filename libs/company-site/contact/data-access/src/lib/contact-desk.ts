import { Service, inject } from '@angular/core';
import { ApiClient } from '@marketplace/core/api/util';
import { MarketStore } from '@marketplace/core/configuration/util';
import { FormValues } from '@marketplace/core/forms/util';

/** What people ask the company for. Somebody reads all of it, so nobody needs an account. */
@Service()
export class ContactDesk {
  private readonly api = inject(ApiClient);
  private readonly market = inject(MarketStore);

  /** @param form its page, such as `talk-to-sales` */
  async ask(form: string, answers: FormValues): Promise<void> {
    const { market } = this.market.configuration();
    await this.api.post(`markets/${market}/requests`, {
      kind: `company-site/contact/${form}`,
      answers,
    });
  }
}
