import { Component, computed, inject, signal } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Attempt } from '@marketplace/core/errors/util';
import { SchemaForm } from '@marketplace/core/forms/ui';
import { FormSchema, FormValues } from '@marketplace/core/forms/util';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Permissions } from '@marketplace/core/permissions/util';
import { describePage } from '@marketplace/core/seo/data-access';
import { Alert } from '@marketplace/design-system/alert';
import { Badge } from '@marketplace/design-system/badge';
import { Button } from '@marketplace/design-system/button';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { Skeleton } from '@marketplace/design-system/skeleton';
import { StudioDraft } from '@marketplace/studio/markets/data-access';
import { PublishingStore } from '@marketplace/studio/publishing/data-access';
import { toDay } from '@marketplace/toolkit/dates';
import { PlanNotice } from '../plan-notice/plan-notice';

/** What goes out with the next version, and when. */
@Component({
  selector: 'studio-publish-page',
  imports: [
    Alert,
    Badge,
    Button,
    EmptyState,
    ErrorMessage,
    MarketLink,
    PageHeading,
    PageLayout,
    PlanNotice,
    SchemaForm,
    Skeleton,
    Slot,
    TextPipe,
  ],
  templateUrl: './publish-page.html',
  styleUrl: './publish-page.scss',
})
export class PublishPage {
  protected readonly draft = inject(StudioDraft);
  protected readonly store = inject(PublishingStore);
  private readonly permissions = inject(Permissions);

  protected readonly canPublish = computed(() =>
    this.permissions.can('studio.publishing.manage'),
  );
  protected readonly hasProblems = computed(() =>
    this.store.changes()?.some(({ problems }) => problems.length),
  );
  protected readonly publishing = new Attempt();
  protected readonly published = signal<number | undefined>(undefined);
  /** Only right after publishing: whatever was saved since then would be lost. */
  protected readonly canTakeBack = computed(
    () =>
      this.canPublish() &&
      !this.draft.waiting().length &&
      !this.draft.unsaved().length,
  );

  protected readonly isLater = signal(false);
  protected readonly start: FormValues = { when: 'now' };
  protected readonly schema = computed(
    (): FormSchema => ({
      fields: [
        {
          name: 'note',
          label: 'What is new',
          type: 'long-text',
          max: 500,
          help: 'Only for people who work here. It helps to find this version again.',
        },
        {
          name: 'when',
          label: 'When',
          type: 'choice',
          required: true,
          options: [
            { value: 'now', label: 'Now' },
            { value: 'later', label: 'Later, by itself' },
          ],
        },
        ...(this.isLater()
          ? [
              {
                name: 'day',
                label: 'Day',
                type: 'date',
                required: true,
                min: toDay(new Date()),
              } as const,
              {
                name: 'time',
                label: 'Time',
                type: 'time',
                required: true,
                help: 'Where you are now.',
              } as const,
            ]
          : []),
      ],
    }),
  );

  constructor() {
    describePage(() => ({
      title: 'Publish',
      description:
        'Let everybody see what you changed, now or at a moment you choose. An earlier version is always one step away.',
      isPrivate: true,
    }));
  }

  protected async publish({
    note,
    when,
    day,
    time,
  }: FormValues): Promise<void> {
    const about = String(note ?? '').trim();
    await this.publishing.run(async () => {
      if (when === 'later') {
        await this.draft.schedule(new Date(`${day}T${time}`), about);
        return;
      }
      const { number } = await this.draft.publish(about);
      this.published.set(number);
    });
  }

  protected async takeBack(): Promise<void> {
    await this.publishing.run(async () => {
      const { number } = await this.draft.takeBack();
      this.published.set(number);
    });
  }

  protected cancelPlan(): Promise<boolean> {
    return this.publishing.run(() => this.draft.cancelPlan());
  }
}
