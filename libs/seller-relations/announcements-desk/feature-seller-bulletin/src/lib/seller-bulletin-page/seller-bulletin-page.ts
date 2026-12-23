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
import { Permissions } from '@marketplace/core/permissions/util';
import { NextSteps } from '@marketplace/core/processes/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Alert } from '@marketplace/design-system/alert';
import { LoadingState } from '@marketplace/design-system/skeleton';
import {
  MessageTemplate,
  MessageTemplateStatus,
  messageTemplateTitle,
} from '@marketplace/entities/message-template/model';
import {
  MessageTemplateHighlight,
  MessageTemplateInspector,
  MessageTemplateLabel,
  MessageTemplateTile,
  MessageTemplateTitlePipe,
} from '@marketplace/entities/message-template/ui';
import { AnnouncementsDeskStore } from '@marketplace/seller-relations/announcements-desk/data-access';
import { SellerBulletinPageFacts } from '../seller-bulletin-page-facts/seller-bulletin-page-facts';

/** The text, its audience and how it was read. */
@Component({
  selector: 'seller-relations-seller-bulletin-page',
  imports: [
    ActionsMenu,
    Alert,
    Arrangement,
    Each,
    LoadFailure,
    LoadingState,
    MessageTemplateHighlight,
    MessageTemplateInspector,
    MessageTemplateLabel,
    MessageTemplateTile,
    MessageTemplateTitlePipe,
    NextSteps,
    PageLayout,
    RecordHeading,
    SellerBulletinPageFacts,
    Slot,
    TextPipe,
  ],
  templateUrl: './seller-bulletin-page.html',
  styles: `
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.25rem / 1.3 var(--font-heading);
    }
  `,
})
export class SellerBulletinPage {
  private readonly store = inject(AnnouncementsDeskStore);
  private readonly permissions = inject(Permissions);
  protected readonly canEdit = computed(() =>
    this.permissions.can('seller-relations.announcements-desk.manage'),
  );
  protected readonly saving = new Attempt();

  protected readonly id = injectRouteId();
  protected readonly messageTemplate = this.store.one(this.id);
  private readonly around = this.store.list(() => ({ pageSize: 5 }));
  protected readonly others = computed(() =>
    this.around.hasValue()
      ? this.around.value().items.filter(({ id }) => id !== this.id())
      : [],
  );

  protected readonly steps = computed(() =>
    this.messageTemplate.hasValue() &&
    this.permissions.can('seller-relations.announcements-desk.manage')
      ? this.store.steps(this.messageTemplate.value())
      : [],
  );
  protected readonly moving = new Attempt();

  constructor() {
    describePage(() => {
      const messageTemplate = this.messageTemplate.hasValue()
        ? this.messageTemplate.value()
        : undefined;
      return {
        title: messageTemplate
          ? messageTemplateTitle(messageTemplate)
          : 'Seller bulletin',
        description: 'The text, its audience and how it was read.',
        isPrivate: true,
      };
    });
  }

  protected async move(status: MessageTemplateStatus): Promise<void> {
    const messageTemplate = this.messageTemplate.value();
    if (!messageTemplate) return;
    await this.moving.run(async () =>
      this.messageTemplate.set(await this.store.move(messageTemplate, status)),
    );
  }
  protected async save(changes: Partial<MessageTemplate>): Promise<void> {
    const messageTemplate = this.messageTemplate.value();
    if (!messageTemplate) return;
    await this.saving.run(async () =>
      this.messageTemplate.set(
        await this.store.change(messageTemplate.id, changes),
      ),
    );
  }
}
