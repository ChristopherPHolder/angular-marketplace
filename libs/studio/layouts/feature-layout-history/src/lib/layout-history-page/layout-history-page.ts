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
import { Skeleton } from '@marketplace/design-system/skeleton';
import {
  SectionName,
  StudioDraft,
} from '@marketplace/studio/markets/data-access';

const ABOUT_LAYOUTS: readonly SectionName[] = [
  'pages',
  'frame',
  'frameOptions',
];

/** Every version that changed a layout. Going back makes a draft, so nobody sees it yet. */
@Component({
  selector: 'studio-layout-history-page',
  imports: [
    Alert,
    Badge,
    Button,
    EmptyState,
    ErrorMessage,
    MarketLink,
    PageHeading,
    PageLayout,
    Skeleton,
    Slot,
    TextPipe,
  ],
  templateUrl: './layout-history-page.html',
  styleUrl: './layout-history-page.scss',
})
export class LayoutHistoryPage {
  private readonly draft = inject(StudioDraft);
  private readonly permissions = inject(Permissions);
  private readonly texts = inject(Texts);

  protected readonly canManage = computed(() =>
    this.permissions.can('studio.layouts.manage'),
  );
  protected readonly restoring = new Attempt();
  protected readonly restored = signal<number | undefined>(undefined);
  protected readonly versions = this.draft.versions();
  protected readonly rows = computed(() => {
    if (!this.versions.hasValue()) return undefined;
    const [live] = this.versions.value();
    return this.versions
      .value()
      .filter(({ sections, by }) => {
        const isStart = !by;
        return isStart || sections.some((one) => ABOUT_LAYOUTS.includes(one));
      })
      .map((version) => ({
        ...version,
        isLive: version.number === live.number,
        date: this.texts.date(version.publishedAt),
      }));
  });

  constructor() {
    describePage(() => ({
      title: 'Layout history',
      description: 'Every version that changed what goes where.',
      isPrivate: true,
    }));
  }

  protected async restore(number: number): Promise<void> {
    this.restored.set(undefined);
    await this.restoring.run(async () => {
      await this.draft.restore(number);
      this.restored.set(number);
    });
  }
}
