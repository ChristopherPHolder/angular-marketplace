import { Component, computed, inject } from '@angular/core';
import { ActionsMenu } from '@marketplace/core/actions/ui';
import { LoadFailure } from '@marketplace/core/errors/ui';
import { Attempt } from '@marketplace/core/errors/util';
import {
  Arrangement,
  Each,
  PageLayout,
  RecordHeading,
  Slot,
} from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectRouteId } from '@marketplace/core/navigation/data-access';
import { Moment, Moments, NextSteps } from '@marketplace/core/processes/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Alert } from '@marketplace/design-system/alert';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { WebhooksStore } from '@marketplace/developers/webhooks/data-access';
import {
  Webhook,
  WebhookStatus,
  webhookTitle,
} from '@marketplace/entities/webhook/model';
import {
  WebhookCard,
  WebhookHighlight,
  WebhookInspector,
  WebhookLabel,
  WebhookTitlePipe,
} from '@marketplace/entities/webhook/ui';
import { WebhookPageFacts } from '../webhook-page-facts/webhook-page-facts';

/** What was sent, what came back, and when we try again. */
@Component({
  selector: 'developers-webhook-page',
  imports: [
    ActionsMenu,
    Alert,
    Arrangement,
    Each,
    LoadFailure,
    LoadingState,
    Moments,
    NextSteps,
    PageLayout,
    RecordHeading,
    Slot,
    TextPipe,
    WebhookCard,
    WebhookHighlight,
    WebhookInspector,
    WebhookLabel,
    WebhookPageFacts,
    WebhookTitlePipe,
  ],
  templateUrl: './webhook-page.html',
  styles: `
    section {
      margin-block-start: calc(var(--space) * 8);
    }
    section:first-child {
      margin-block-start: 0;
    }
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.25rem / 1.3 var(--font-heading);
    }
  `,
})
export class WebhookPage {
  private readonly store = inject(WebhooksStore);

  protected readonly saving = new Attempt();

  protected readonly id = injectRouteId();
  protected readonly webhook = this.store.one(this.id);
  private readonly around = this.store.list(() => ({ pageSize: 5 }));
  protected readonly others = computed(() =>
    this.around.hasValue()
      ? this.around.value().items.filter(({ id }) => id !== this.id())
      : [],
  );

  protected readonly moments = computed((): readonly Moment[] => {
    const webhook = this.webhook.hasValue() ? this.webhook.value() : undefined;
    return [
      { label: 'Last message', at: webhook?.lastDeliveryAt },
      { label: 'Made', at: webhook?.createdAt },
    ];
  });
  protected readonly steps = computed(() =>
    this.webhook.hasValue() ? this.store.steps(this.webhook.value()) : [],
  );
  protected readonly moving = new Attempt();

  constructor() {
    describePage(() => {
      const webhook = this.webhook.hasValue()
        ? this.webhook.value()
        : undefined;
      return {
        title: webhook ? webhookTitle(webhook) : 'Webhook',
        description: 'What was sent, what came back, and when we try again.',
        isPrivate: true,
      };
    });
  }

  protected async move(status: WebhookStatus): Promise<void> {
    const webhook = this.webhook.value();
    if (!webhook) return;
    await this.moving.run(async () =>
      this.webhook.set(await this.store.move(webhook, status)),
    );
  }
  protected async save(changes: Partial<Webhook>): Promise<void> {
    const webhook = this.webhook.value();
    if (!webhook) return;
    await this.saving.run(async () =>
      this.webhook.set(await this.store.change(webhook.id, changes)),
    );
  }
}
