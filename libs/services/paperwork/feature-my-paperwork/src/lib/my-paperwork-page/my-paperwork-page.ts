import { Component, computed, inject, signal } from '@angular/core';
import { LoadFailure } from '@marketplace/core/errors/ui';
import { Attempt } from '@marketplace/core/errors/util';
import {
  PageHeading,
  PageLayout,
  PageSection,
  Slot,
} from '@marketplace/core/layout/ui';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { injectRouteId } from '@marketplace/core/navigation/data-access';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Alert } from '@marketplace/design-system/alert';
import { Button } from '@marketplace/design-system/button';
import { Progress } from '@marketplace/design-system/progress';
import { LoadingState } from '@marketplace/design-system/skeleton';
import {
  PaperworkStore,
  fileOf,
} from '@marketplace/services/paperwork/data-access';
import { ChosenPaper, NeededPapers } from '@marketplace/services/paperwork/ui';
import { progressOf } from '@marketplace/services/paperwork/util';
import { toDay } from '@marketplace/toolkit/dates';

/** How far the office is, and what it still waits for. */
@Component({
  selector: 'services-my-paperwork-page',
  imports: [
    Alert,
    Button,
    DatePipe,
    LoadFailure,
    LoadingState,
    MarketLink,
    NeededPapers,
    PageHeading,
    PageLayout,
    PageSection,
    Progress,
    Slot,
    TextPipe,
  ],
  templateUrl: './my-paperwork-page.html',
  styleUrl: './my-paperwork-page.scss',
})
export class MyPaperworkPage {
  private readonly store = inject(PaperworkStore);
  private readonly today = toDay(new Date());

  protected readonly found = this.store.offer(injectRouteId());
  protected readonly offer = computed(() =>
    this.found.hasValue() ? this.found.value() : undefined,
  );
  protected readonly file = this.store.file(() =>
    this.offer()?.status === 'accepted' ? this.offer()?.id : undefined,
  );
  protected readonly state = computed(() => {
    const stored = this.file.hasValue() ? this.file.value() : undefined;
    if (!stored) return undefined;
    const file = fileOf(stored);
    const progress = progressOf(file);
    const needs = progress.job.needs.length;
    return {
      ...progress,
      handedIn: file.handedIn,
      given: needs - progress.missing.length,
      needs,
      isDone: !!progress.readyOn && progress.readyOn <= this.today,
    };
  });
  protected readonly sending = new Attempt();
  /** Which paper is on its way. */
  protected readonly sent = signal('');

  constructor() {
    describePage(() => ({
      title: this.offer()?.title ?? 'My paperwork',
      description: 'How far the office is, and what it still waits for.',
      isPrivate: true,
    }));
  }

  protected reload(): void {
    this.found.reload();
    this.file.reload();
  }

  protected async handIn(
    offerId: string,
    { paper, file }: ChosenPaper,
  ): Promise<void> {
    this.sent.set(paper);
    await this.sending.run(async () => {
      this.file.set(await this.store.handIn(offerId, paper, file));
    });
    this.sent.set('');
  }
}
