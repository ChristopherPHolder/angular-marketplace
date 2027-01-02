import { Component, inject, input, signal } from '@angular/core';
import { Router } from '@angular/router';
import { LoadFailure } from '@marketplace/core/errors/ui';
import { Attempt } from '@marketplace/core/errors/util';
import { MarketStore } from '@marketplace/core/configuration/util';
import { PageLayout, Slot } from '@marketplace/core/layout/ui';
import { AgoPipe, DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { marketUrl } from '@marketplace/core/navigation/util';
import { describePage } from '@marketplace/core/seo/data-access';
import { Alert } from '@marketplace/design-system/alert';
import { Button } from '@marketplace/design-system/button';
import { CopyButton } from '@marketplace/design-system/copy-button';
import { Skeleton } from '@marketplace/design-system/skeleton';
import { ExercisesStore } from '@marketplace/learning/exercises/data-access';
import {
  Exercise,
  solutionOf,
  solvedIn,
} from '@marketplace/learning/exercises/util';

/** One exercise for whoever had it made: its link, its tasks and how it went. */
@Component({
  selector: 'learning-exercise-page',
  imports: [
    AgoPipe,
    Alert,
    Button,
    CopyButton,
    DatePipe,
    LoadFailure,
    MarketLink,
    PageLayout,
    Skeleton,
    Slot,
    TextPipe,
  ],
  templateUrl: './exercise-page.html',
  styleUrl: './exercise-page.scss',
})
export class ExercisePage {
  private readonly store = inject(ExercisesStore);
  private readonly router = inject(Router);
  private readonly market = inject(MarketStore).configuration;

  readonly id = input<string>();

  protected readonly exercise = this.store.one(this.id);
  /** Asked once more, because nobody gets it back. */
  protected readonly isSure = signal(false);
  protected readonly removing = new Attempt();
  protected readonly solutionOf = solutionOf;
  protected readonly solvedIn = solvedIn;

  constructor() {
    describePage(() => ({
      title: this.exercise.hasValue()
        ? this.exercise.value().title
        : 'Exercise',
      description: 'The link, the tasks and how it went.',
      isPrivate: true,
    }));
  }

  /** The link without our address, to open it here. */
  protected playPath({ page }: Exercise): string {
    return `learning/exercises/play/${page.split('/').at(-1)}`;
  }

  protected async remove(): Promise<void> {
    const id = this.id();
    if (!id) return;
    const isGone = await this.removing.run(() => this.store.remove(id));
    if (!isGone) return;
    const { market } = this.market();
    await this.router.navigateByUrl(marketUrl(market, 'learning/exercises'));
  }
}
