import type { Picture } from '@marketplace/core/media/util';
import type { TrainingStatus, TrainingTopic } from './training-options';

/** One training, whichever source it comes from. */
export interface Training {
  /** With its source: `demo:12`. */
  readonly id: string;
  readonly status: TrainingStatus;
  readonly title: string;
  readonly userId: string;
  readonly userName: string;
  readonly topic: TrainingTopic;
  readonly trainer?: string;
  readonly picture?: Picture;
  /** In hours. */
  readonly hours: number;
  readonly required: boolean;
  readonly dueAt: string;
  readonly passedAt?: string;
  /** In months. */
  readonly validMonths: number;
}

/** What somebody fills in. Everything else is up to whoever keeps it. */
export type TrainingDraft = Omit<Training, 'id' | 'userName' | 'status'> & {
  /** Without it, a new one starts as `open`. */
  readonly status?: TrainingStatus;
};
