/** What people say about a listing that can help others. */
export type HelpedKind = 'review' | 'question';

/** What helped whoever is signed in, such as `review/demo:12`. */
export interface HelpedAnswer {
  readonly ids: readonly string[];
}

/** The same after they said so for one of them, with how many it helped by now. */
export interface HelpedCount extends HelpedAnswer {
  readonly helpful: number;
}

export const helpedKey = (kind: string, id: string): string => `${kind}/${id}`;
