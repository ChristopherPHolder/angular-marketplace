import { Service, inject } from '@angular/core';
import { ApiClient } from '@marketplace/core/api/util';
import { MarketStore } from '@marketplace/core/configuration/util';

/** What became of a form somebody sent. */
export interface SentForm {
  readonly id: string;
  readonly kind: string;
  readonly about?: string;
  readonly answers: Readonly<Record<string, unknown>>;
  readonly status: string;
  readonly sentAt: string;
}

/** Finds what the questionnaires of a page show. */
@Service()
export class QuestionnairesStore {
  private readonly api = inject(ApiClient);
  private readonly market = inject(MarketStore);

  /**
   * Sends what somebody filled in.
   *
   * @param what the form, such as `call-back`
   * @param about the id of what it is about, if anything
   */
  async send(
    what: string,
    answers: Readonly<Record<string, unknown>>,
    about?: string,
  ): Promise<SentForm> {
    const sent = await this.api.post<SentForm>(
      `markets/${this.market.configuration().market}/requests`,
      {
        kind: `blocks/questionnaires/${what}`,
        about,
        answers,
      },
    );
    return sent;
  }
}
