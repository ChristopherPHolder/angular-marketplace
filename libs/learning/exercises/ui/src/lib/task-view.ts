import { Directive, input, output } from '@angular/core';
import { Task } from '@marketplace/learning/exercises/util';

/** What every kind of task is for the page around it. */
@Directive()
export abstract class TaskView<T extends Task> {
  readonly task = input.required<T>();
  /** Decides how things are mixed: the same on the server and in the browser. */
  readonly seed = input.required<string>();
  /** It is solved, or the answer was shown. Nothing can be changed any more. */
  readonly isOver = input(false);

  /** Somebody answered: `true` once all of it is right. */
  readonly tried = output<boolean>();
}
