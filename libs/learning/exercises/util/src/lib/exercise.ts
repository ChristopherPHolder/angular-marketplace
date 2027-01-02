import { Picture } from '@marketplace/core/media/util';
import { Task } from './task';

/** A few tasks for one day, as whoever plays sees them. */
export interface PlayExercise {
  readonly title: string;
  /** One or two sentences before it starts. */
  readonly about?: string;
  /** One emoji for its cover. */
  readonly emoji?: string;
  readonly picture?: Picture;
  /** The language it is in, such as `de`. It is read out in that one. */
  readonly language?: string;
  readonly minutes?: number;
  readonly tasks: readonly Task[];
}

export interface ExerciseDraft extends PlayExercise {
  /** `2027-01-04` */
  readonly day: string;
}

/** How one task went. */
export interface TaskResult {
  readonly mistakes: number;
  /** Without being shown the answer. */
  readonly isSolved: boolean;
}

/** One time somebody played it to the end. Nobody says who it was. */
export interface PlayResult {
  readonly seconds: number;
  /** In the order of the tasks. */
  readonly tasks: readonly TaskResult[];
}

export interface PlayedResult extends PlayResult {
  readonly at: string;
}

export interface Exercise extends ExerciseDraft {
  readonly id: string;
  /** Whoever has this link can play, without an account. */
  readonly page: string;
  readonly madeAt: string;
  /** The newest first. */
  readonly results: readonly PlayedResult[];
}

/** One in a list, without its tasks. */
export interface ExerciseSummary
  extends Pick<
    Exercise,
    'id' | 'title' | 'day' | 'emoji' | 'minutes' | 'page'
  > {
  readonly tasks: number;
  readonly played: number;
  /** The last time. */
  readonly solved?: number;
}

export const solvedIn = ({ tasks }: PlayResult): number =>
  tasks.filter(({ isSolved }) => isSolved).length;
