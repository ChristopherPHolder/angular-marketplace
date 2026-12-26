import { Injector, ResourceRef, inject, resource } from '@angular/core';
import { ApiClient } from '@marketplace/core/api/util';
import { MarketStore } from '@marketplace/core/configuration/util';
import {
  NewNotification,
  Notifications,
} from '@marketplace/core/notifications/util';

/** What became of a form somebody sent. */
export interface SentForm {
  readonly id: string;
  readonly kind: string;
  readonly about?: string;
  readonly answers: Readonly<Record<string, unknown>>;
  readonly status: string;
  readonly sentAt: string;
}

/** What others hear when something happens in a domain. */
export interface Tells {
  /** `create`, `send`, `save`, what it became, or a moment of the store's own. */
  readonly on: string;
  /** Such as `order.placed`. */
  readonly topic: string;
  /** `{what}` is the property called `value`. */
  readonly text: string;
  readonly value?: string;
  readonly tone?: NewNotification['tone'];
  /** The id goes along as `param`. */
  readonly action?: {
    readonly label: string;
    readonly name: string;
    readonly param: string;
  };
  /** Only when it has this status. */
  readonly when?: string;
}

/** What every domain can do: send forms, and keep the settings of its pages. */
export abstract class DomainStore {
  protected readonly marketStore = inject(MarketStore);
  private readonly injector = inject(Injector);

  /** `fleet/vehicles` */
  protected abstract readonly domain: string;
  protected readonly tells: readonly Tells[] = [];

  // Most domains never need these two, so they ask for them once they do.
  protected get api(): ApiClient {
    return this.injector.get(ApiClient);
  }
  protected get notifier(): Notifications {
    return this.injector.get(Notifications);
  }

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
    const sent = await this.api.post<SentForm>(`${this.inMarket()}/requests`, {
      kind: `${this.domain}/${what}`,
      about,
      answers,
    });
    this.tell('send');
    return sent;
  }

  /** What was kept for a page. An empty object when nobody changed anything. */
  settings(
    page: string,
  ): ResourceRef<Readonly<Record<string, unknown>> | undefined> {
    const path = this.settingsPath(page);
    return resource({
      id: path,
      loader: () => this.api.get<Readonly<Record<string, unknown>>>(path),
    });
  }

  async keep(
    page: string,
    values: Readonly<Record<string, unknown>>,
  ): Promise<void> {
    await this.api.put(this.settingsPath(page), values);
    this.tell('save');
  }

  /** Tells others about a moment, where somebody wants to know. */
  protected tell(moment: string, about?: { readonly id: string }): void {
    const known = about as Readonly<Record<string, string>> | undefined;
    for (const { on, topic, text, value, tone, action, when } of this.tells) {
      if (on !== moment || (when && known?.['status'] !== when)) continue;
      this.notifier.push({
        topic,
        text,
        ...(value && known && { values: { what: known[value] } }),
        ...(tone && { tone }),
        ...(action &&
          about && {
            action: {
              label: action.label,
              name: action.name,
              params: { [action.param]: about.id },
            },
          }),
      });
    }
  }

  private settingsPath(page: string): string {
    return `${this.inMarket()}/settings/${this.domain}/${page}`;
  }

  protected inMarket(): string {
    return `markets/${this.marketStore.configuration().market}`;
  }
}
