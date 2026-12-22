import { Component, inject } from '@angular/core';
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
import { Card } from '@marketplace/design-system/card';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { Skeleton } from '@marketplace/design-system/skeleton';
import {
  SectionName,
  StudioDraft,
} from '@marketplace/studio/markets/data-access';
import {
  PublishingStore,
  SectionChange,
} from '@marketplace/studio/publishing/data-access';
import { ChangeList } from '@marketplace/studio/publishing/ui';

/** Every part of the draft that differs from the market people see. */
@Component({
  selector: 'studio-changes-page',
  imports: [
    Alert,
    Badge,
    Button,
    Card,
    ChangeList,
    EmptyState,
    ErrorMessage,
    MarketLink,
    PageHeading,
    PageLayout,
    Skeleton,
    Slot,
    TextPipe,
  ],
  templateUrl: './changes-page.html',
  styleUrl: './changes-page.scss',
})
export class ChangesPage {
  private readonly permissions = inject(Permissions);
  protected readonly store = inject(PublishingStore);
  protected readonly draft = inject(StudioDraft);
  protected readonly texts = inject(Texts);
  protected readonly discarding = new Attempt();

  constructor() {
    describePage(() => ({
      title: 'Changes',
      description:
        'What is different from what people see now. Nothing of it shows before you publish it.',
      isPrivate: true,
    }));
  }

  protected mayChange({ domain }: SectionChange): boolean {
    return this.permissions.can(`${domain.replace('/', '.')}.manage`);
  }

  protected async discard(section: SectionName): Promise<void> {
    await this.discarding.run(() => this.store.discard(section));
  }
}
