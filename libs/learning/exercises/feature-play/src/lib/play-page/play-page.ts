import { ViewportScroller } from '@angular/common';
import { Component, computed, inject, input, signal } from '@angular/core';
import { LoadFailure } from '@marketplace/core/errors/ui';
import { Attempt } from '@marketplace/core/errors/util';
import { PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Alert } from '@marketplace/design-system/alert';
import { Button } from '@marketplace/design-system/button';
import { Image } from '@marketplace/design-system/image';
import { Progress } from '@marketplace/design-system/progress';
import { Skeleton } from '@marketplace/design-system/skeleton';
import { ExercisesStore } from '@marketplace/learning/exercises/data-access';
import {
  PlayResult,
  TaskResult,
  solvedIn,
} from '@marketplace/learning/exercises/util';
import { TaskPlayer } from '../task-player/task-player';

/**
 * Where a child plays, without an account: whoever has the link. Nothing here
 * asks who it is, and nothing leads away from it.
 */
@Component({
  selector: 'learning-play-page',
  imports: [
    Alert,
    Button,
    Image,
    LoadFailure,
    PageLayout,
    Progress,
    Skeleton,
    Slot,
    TaskPlayer,
    TextPipe,
  ],
  templateUrl: './play-page.html',
  styleUrl: './play-page.scss',
})
export class PlayPage {
  private readonly store = inject(ExercisesStore);
  private readonly viewport = inject(ViewportScroller);

  /** From the address: the secret in the link. */
  readonly id = input<string>();

  protected readonly exercise = this.store.play(this.id);
  protected readonly tasks = computed(() =>
    this.exercise.hasValue() ? this.exercise.value().tasks : [],
  );
  /** Another one each time, so things lie in other places. */
  private readonly round = signal(0);
  protected readonly results = signal<readonly TaskResult[]>([]);
  protected readonly startedAt = signal<number | undefined>(undefined);
  /** A list of one: each task gets a player of its own. */
  protected readonly current = computed(() => {
    const at = this.results().length;
    const task = this.tasks().at(at);
    return task
      ? [{ task, at, seed: `${this.id()} ${this.round()} ${at}` }]
      : [];
  });
  protected readonly isFinished = computed(
    () => this.tasks().length > 0 && !this.current().length,
  );
  protected readonly solved = computed(() =>
    solvedIn({ seconds: 0, tasks: this.results() }),
  );
  protected readonly saving = new Attempt(
    () => 'We couldn’t save how it went. Try it again.',
  );
  private played: PlayResult | undefined;

  constructor() {
    describePage(() => ({
      title: this.exercise.hasValue()
        ? this.exercise.value().title
        : 'Exercise',
      description: 'Questions and small games.',
      isPrivate: true,
    }));
  }

  protected start(): void {
    this.round.update((round) => round + 1);
    this.results.set([]);
    this.startedAt.set(Date.now());
    this.toTheTop();
  }

  protected async next(result: TaskResult): Promise<void> {
    this.results.update((all) => [...all, result]);
    this.toTheTop();
    if (!this.isFinished()) return;
    const seconds = Math.round((Date.now() - (this.startedAt() ?? 0)) / 1000);
    this.played = {
      // Somebody who comes back the day after didn't play all night.
      seconds: Math.min(seconds, 86_400),
      tasks: this.results(),
    };
    await this.save();
  }

  /** What comes next begins there, however far down the last button was. */
  private toTheTop(): void {
    this.viewport.scrollToPosition([0, 0]);
  }

  protected async save(): Promise<void> {
    const { played } = this;
    const id = this.id();
    if (!played || !id) return;
    await this.saving.run(() => this.store.finish(id, played));
  }
}
