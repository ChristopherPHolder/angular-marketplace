import {
  Component,
  booleanAttribute,
  computed,
  inject,
  input,
  linkedSignal,
  output,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { Session } from '@marketplace/core/session/util';
import { Button } from '@marketplace/design-system/button';
import { RatingInput } from '@marketplace/design-system/rating-input';
import {
  ApplicationScore,
  averageScore,
} from '@marketplace/entities/job-application/model';
import { groupBy } from '@marketplace/toolkit/collections';

/** What everybody is asked about, unless others asked about something else before. */
const QUESTIONS = ['Experience', 'Working together', 'Curiosity'];
const STARS = ['Not at all', 'A little', 'Well enough', 'Good', 'Very good'];

/**
 * What everybody who met an applicant thinks. Others stay hidden until one has
 * given an own opinion, so nobody just agrees with the first.
 */
@Component({
  selector: 'company-site-opinions',
  imports: [Button, RatingInput, TextPipe],
  templateUrl: './opinions.html',
  styleUrl: './opinions.scss',
})
export class Opinions {
  readonly scores = input.required<readonly ApplicationScore[]>();
  readonly readonly = input(false, { transform: booleanAttribute });
  readonly busy = input(false, { transform: booleanAttribute });
  /** All of one's own. */
  readonly given = output<readonly ApplicationScore[]>();

  private readonly me = inject(Session).user;
  private readonly texts = inject(Texts);

  protected readonly questions = computed(() => {
    const asked = [...new Set(this.scores().map(({ about }) => about))];
    return asked.length ? asked : QUESTIONS;
  });
  protected readonly stars = computed(() =>
    STARS.map((star) => this.texts.text(star)),
  );
  private readonly mine = computed(() =>
    this.scores().filter(({ byId }) => byId === this.me()?.id),
  );
  protected readonly isHidden = computed(
    () => !this.readonly() && !this.mine().length && this.scores().length > 0,
  );
  protected readonly average = computed(() => averageScore(this.scores()));
  protected readonly people = computed(() =>
    [...groupBy(this.scores(), ({ byId }) => byId)].map(([id, scores]) => ({
      id,
      name: scores[0].byName,
      scores,
    })),
  );
  protected readonly draft = linkedSignal(
    (): Readonly<Record<string, number>> =>
      Object.fromEntries(this.mine().map(({ about, score }) => [about, score])),
  );
  protected readonly isComplete = computed(() =>
    this.questions().every((about) => this.draft()[about]),
  );

  protected rate(about: string, score: number): void {
    this.draft.update((draft) => ({ ...draft, [about]: score }));
  }

  protected give(): void {
    const { id = '', name = '' } = this.me() ?? {};
    this.given.emit(
      this.questions().map((about) => ({
        byId: id,
        byName: name,
        about,
        score: this.draft()[about],
      })),
    );
  }
}
