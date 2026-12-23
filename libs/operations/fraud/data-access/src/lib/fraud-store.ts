import { ResourceRef, Service, inject, resource, signal } from '@angular/core';
import { ApiClient, reloadOn } from '@marketplace/core/api/util';
import { MarketStore } from '@marketplace/core/configuration/util';
import {
  FraudCase,
  FraudDecision,
  FraudFile,
  FraudRules,
  PastPayment,
} from '@marketplace/operations/fraud/util';

/** Accounts whose payments look wrong. The server works out who they are. */
@Service()
export class FraudStore {
  private readonly api = inject(ApiClient);
  private readonly market = inject(MarketStore);
  private readonly version = signal(0);

  /** All of them, the worst first. */
  cases(): ResourceRef<readonly FraudCase[] | undefined> {
    return reloadOn(
      resource({
        id: `fraud-cases:${this.market.configuration().market}`,
        loader: () => this.api.get<readonly FraudCase[]>(this.path('cases')),
      }),
      this.version,
    );
  }

  /** @param id of the account */
  file(id: () => string | undefined): ResourceRef<FraudFile | undefined> {
    return resource({
      params: id,
      loader: ({ params }) => this.api.get<FraudFile>(this.casePath(params)),
    });
  }

  take(id: string): Promise<FraudFile> {
    return this.change(this.api.put(`${this.casePath(id)}/taker`, {}));
  }

  async giveBack(id: string): Promise<FraudFile> {
    await this.change(this.api.delete(`${this.casePath(id)}/taker`));
    return this.api.get<FraudFile>(this.casePath(id));
  }

  /** Blocking somebody also stops the payments that are still on their way. */
  decide(id: string, decision: FraudDecision): Promise<FraudFile> {
    return this.change(
      this.api.post(`${this.casePath(id)}/decisions`, decision),
    );
  }

  rules(): ResourceRef<FraudRules | undefined> {
    return resource({
      loader: () => this.api.get<FraudRules>(this.path('rules')),
    });
  }

  saveRules(rules: FraudRules): Promise<FraudRules> {
    return this.change(this.api.put(this.path('rules'), rules));
  }

  /** What was paid before and how it went, to try rules on. */
  past(): ResourceRef<readonly PastPayment[] | undefined> {
    return resource({
      loader: () => this.api.get<readonly PastPayment[]>(this.path('past')),
    });
  }

  private async change<T>(request: Promise<T>): Promise<T> {
    const changed = await request;
    this.version.update((version) => version + 1);
    return changed;
  }

  private casePath(id: string): string {
    return this.path(`cases/${encodeURIComponent(id)}`);
  }

  private path(what: string): string {
    const { market } = this.market.configuration();
    return `markets/${market}/areas/operations/fraud/${what}`;
  }
}
