import { Component, computed, inject, signal } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Attempt } from '@marketplace/core/errors/util';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Permissions } from '@marketplace/core/permissions/util';
import { describePage } from '@marketplace/core/seo/data-access';
import { Alert } from '@marketplace/design-system/alert';
import { Badge } from '@marketplace/design-system/badge';
import { Button } from '@marketplace/design-system/button';
import { Skeleton } from '@marketplace/design-system/skeleton';
import {
  MarketsStore,
  StudioDraft,
  letAgentsHelp,
  setUpSteps,
} from '@marketplace/studio/markets/data-access';
import { PagePreview } from '@marketplace/studio/markets/ui';
import { AgentAccess } from '../agent-access/agent-access';

/** Says what the server refused for, such as a color nobody can read. */
const whyNot = (error: unknown) =>
  (error as { status?: number; message?: string } | undefined)?.status === 422
    ? ((error as Error).message ?? '')
    : 'That didn’t work. Try it again in a moment.';

/**
 * Every decision on the way to a new market, what it looks like with them, and
 * the button that lets everybody in.
 */
@Component({
  selector: 'studio-set-up-page',
  imports: [
    AgentAccess,
    Alert,
    Badge,
    Button,
    ErrorMessage,
    MarketLink,
    PageHeading,
    PageLayout,
    PagePreview,
    Skeleton,
    Slot,
    TextPipe,
  ],
  templateUrl: './set-up-page.html',
  styleUrl: './set-up-page.scss',
})
export class SetUpPage {
  protected readonly draft = inject(StudioDraft);
  private readonly markets = inject(MarketsStore);
  private readonly permissions = inject(Permissions);

  protected readonly pages = this.markets.previewPages();
  protected readonly canOpen = computed(() =>
    this.permissions.can('studio.markets.manage'),
  );
  /** Each step, and whether this market differs there from what it started as. */
  protected readonly steps = computed(() => {
    const changed = Object.keys(this.draft.changes());
    return this.all().map((step) => ({
      ...step,
      isOwn: step.sections.some((section) => changed.includes(section)),
    }));
  });
  protected readonly opening = new Attempt(whyNot);
  /** Only right after it: later, an open market is nothing to announce. */
  protected readonly hasOpened = signal(false);

  private readonly all = setUpSteps();

  constructor() {
    letAgentsHelp();
    describePage(() => ({
      title: 'Set up',
      description:
        'One decision after the other, each on a real page of the market. Nobody else sees it until you open it.',
      isPrivate: true,
    }));
  }

  protected async open(): Promise<void> {
    const isOpen = await this.opening.run(() => this.draft.open());
    if (!isOpen) return;
    this.hasOpened.set(true);
    this.markets.refresh();
  }
}
