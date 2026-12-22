import { Component, computed, inject, signal } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Attempt } from '@marketplace/core/errors/util';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Permissions } from '@marketplace/core/permissions/util';
import { describePage } from '@marketplace/core/seo/data-access';
import { Alert } from '@marketplace/design-system/alert';
import { Badge } from '@marketplace/design-system/badge';
import { Button } from '@marketplace/design-system/button';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { FormField } from '@marketplace/design-system/form-field';
import { Skeleton } from '@marketplace/design-system/skeleton';
import { Textarea } from '@marketplace/design-system/textarea';
import { StudioDraft } from '@marketplace/studio/markets/data-access';
import { PublishingStore } from '@marketplace/studio/publishing/data-access';

/** What goes out with the next version, and every version before it. */
@Component({
  selector: 'studio-publish-page',
  imports: [
    Alert,
    Badge,
    Button,
    EmptyState,
    ErrorMessage,
    FormField,
    MarketLink,
    PageHeading,
    PageLayout,
    Skeleton,
    Slot,
    TextPipe,
    Textarea,
  ],
  templateUrl: './publish-page.html',
  styleUrl: './publish-page.scss',
})
export class PublishPage {
  private readonly draft = inject(StudioDraft);
  private readonly permissions = inject(Permissions);
  private readonly texts = inject(Texts);
  protected readonly store = inject(PublishingStore);

  protected readonly canPublish = computed(() =>
    this.permissions.can('studio.publishing.manage'),
  );
  protected readonly note = signal('');
  protected readonly publishing = new Attempt();
  protected readonly published = signal<number | undefined>(undefined);
  protected readonly restoring = new Attempt();
  protected readonly restored = signal<number | undefined>(undefined);

  protected readonly hasProblems = computed(() =>
    this.store.changes()?.some(({ problems }) => problems.length),
  );
  protected readonly isReady = computed(
    () => !this.hasProblems() && this.draft.waiting().length > 0,
  );
  protected readonly versions = this.draft.versions();
  protected readonly rows = computed(() =>
    this.versions.hasValue()
      ? this.versions.value().map((version) => ({
          ...version,
          date: this.texts.date(version.publishedAt),
        }))
      : undefined,
  );

  constructor() {
    describePage(() => ({
      title: 'Publish',
      description:
        'Let everybody see what you changed. An earlier version is always one step away.',
      isPrivate: true,
    }));
  }

  protected async publish(): Promise<void> {
    await this.publishing.run(async () => {
      const { number } = await this.draft.publish(this.note().trim());
      this.published.set(number);
      this.restored.set(undefined);
      this.note.set('');
    });
  }

  protected async restore(number: number): Promise<void> {
    await this.restoring.run(async () => {
      await this.draft.restore(number);
      this.restored.set(number);
      this.published.set(undefined);
    });
  }
}
