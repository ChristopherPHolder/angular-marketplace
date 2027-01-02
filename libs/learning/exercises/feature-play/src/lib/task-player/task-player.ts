import {
  Component,
  ElementRef,
  Injector,
  afterNextRender,
  computed,
  inject,
  input,
  output,
  signal,
  viewChild,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Button } from '@marketplace/design-system/button';
import { Icon } from '@marketplace/design-system/icon';
import { Image } from '@marketplace/design-system/image';
import { Reader } from '@marketplace/learning/exercises/data-access';
import {
  ChooseTask,
  MatchTask,
  MemoryTask,
  OrderTask,
  SortTask,
  TypeTask,
} from '@marketplace/learning/exercises/ui';
import {
  Task,
  TaskResult,
  solutionOf,
} from '@marketplace/learning/exercises/util';

/** After so many mistakes somebody may look. Nobody should have to give up. */
const MAY_LOOK = 2;

/** One task, and what it says to an answer. A new one for each task. */
@Component({
  selector: 'learning-task-player',
  imports: [
    Button,
    ChooseTask,
    Icon,
    Image,
    MatchTask,
    MemoryTask,
    OrderTask,
    SortTask,
    TextPipe,
    TypeTask,
  ],
  templateUrl: './task-player.html',
  styleUrl: './task-player.scss',
})
export class TaskPlayer {
  protected readonly reader = inject(Reader);

  readonly task = input.required<Task>();
  readonly seed = input.required<string>();
  readonly language = input<string>();
  readonly isLast = input(false);
  /** Somebody goes on to the next one. */
  readonly finished = output<TaskResult>();

  private readonly mistakes = signal(0);
  protected readonly outcome = signal<'solved' | 'shown' | undefined>(
    undefined,
  );
  protected readonly isOver = computed(() => this.outcome() !== undefined);
  protected readonly isWrong = computed(
    () => !this.isOver() && this.mistakes() > 0,
  );
  protected readonly mayLook = computed(
    () => !this.isOver() && this.mistakes() >= MAY_LOOK,
  );
  protected readonly solution = computed(() => solutionOf(this.task()));
  private readonly heading =
    viewChild.required<ElementRef<HTMLElement>>('heading');

  private readonly below = viewChild.required<ElementRef<HTMLElement>>('below');
  private readonly injector = inject(Injector);

  constructor() {
    // Where the last button was is something else now.
    afterNextRender(() =>
      this.heading().nativeElement.focus({ preventScroll: true }),
    );
  }

  protected answer(isRight: boolean): void {
    if (isRight) this.outcome.set('solved');
    else this.mistakes.update((count) => count + 1);
    this.showWhatItSays();
  }

  protected show(): void {
    this.outcome.set('shown');
    this.showWhatItSays();
  }

  /** On a phone it may be further down than a child looks. */
  private showWhatItSays(): void {
    afterNextRender(
      () => this.below().nativeElement.scrollIntoView?.({ block: 'nearest' }),
      { injector: this.injector },
    );
  }

  protected read(): void {
    this.reader.read(this.task().question, this.language());
  }

  protected goOn(): void {
    this.reader.stop();
    this.finished.emit({
      mistakes: this.mistakes(),
      isSolved: this.outcome() === 'solved',
    });
  }
}
