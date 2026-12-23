import type { FormQuestion } from '@marketplace/core/forms/util';
import type { FormKind, FormStatus } from './form-options';

/** One form, whichever source it comes from. */
export interface Form {
  /** With its source: `demo:12`. */
  readonly id: string;
  readonly status: FormStatus;
  readonly name: string;
  readonly kind: FormKind;
  readonly intro?: string;
  readonly questions: readonly FormQuestion[];
  readonly button: string;
  readonly thanks: string;
  readonly language: string;
  readonly needsAccount: boolean;
  readonly once: boolean;
  readonly most?: number;
  readonly opensAt?: string;
  readonly closesAt?: string;
  readonly ownerId?: string;
  readonly ownerName?: string;
  readonly answers: number;
  readonly opened?: number;
  readonly updatedAt: string;
}

/** What somebody fills in. Everything else is up to whoever keeps it. */
export type FormDraft = Omit<
  Form,
  'id' | 'ownerName' | 'answers' | 'opened' | 'updatedAt' | 'status'
> & {
  /** Without it, a new one starts as `draft`. */
  readonly status?: FormStatus;
};
