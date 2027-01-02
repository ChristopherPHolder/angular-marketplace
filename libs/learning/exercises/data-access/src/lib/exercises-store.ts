import { ResourceRef, Service, inject } from '@angular/core';
import { SharedLoads } from '@marketplace/core/api/util';
import { DomainStore } from '@marketplace/core/kinds/data-access';
import { LiveChanges } from '@marketplace/core/realtime/util';
import {
  Exercise,
  ExerciseSummary,
  PlayExercise,
  PlayResult,
} from '@marketplace/learning/exercises/util';

/** The exercises somebody has, and the one behind a link. */
@Service()
export class ExercisesStore extends DomainStore {
  protected readonly domain = 'learning/exercises';
  private readonly loads = inject(SharedLoads);
  private readonly changes = inject(LiveChanges);

  /** Everything somebody has, by day. An agent in this window adds to it. */
  all(): ResourceRef<readonly ExerciseSummary[] | undefined> {
    return this.loads.follow(() => {
      const path = this.path('exercises');
      return {
        id: path,
        loader: async () =>
          (
            await this.api.get<{ readonly items: readonly ExerciseSummary[] }>(
              path,
            )
          ).items,
        whenChanged: (reload) =>
          this.changes.listen(({ kind }) => kind === 'market', reload),
      };
    });
  }

  one(id: () => string | undefined): ResourceRef<Exercise | undefined> {
    return this.load('exercises', id);
  }

  remove(id: string): Promise<void> {
    return this.api.delete(this.path(`exercises/${encodeURIComponent(id)}`));
  }

  /** What whoever has the link plays. */
  play(key: () => string | undefined): ResourceRef<PlayExercise | undefined> {
    return this.load('play', key);
  }

  async finish(key: string, result: PlayResult): Promise<void> {
    const path = this.path(`play/${encodeURIComponent(key)}/results`);
    await this.api.post(path, result);
  }

  private load<T>(
    what: string,
    id: () => string | undefined,
  ): ResourceRef<T | undefined> {
    return this.loads.follow(() => {
      const which = id();
      if (!which) return undefined;
      const path = this.path(`${what}/${encodeURIComponent(which)}`);
      return { id: path, loader: () => this.api.get<T>(path) };
    });
  }

  private path(what: string): string {
    return `${this.inMarket()}/areas/learning/${what}`;
  }
}
