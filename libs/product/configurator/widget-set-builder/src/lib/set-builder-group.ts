import { SetBuilderPart } from './set-builder-options';

/** Parts of one kind, and the one that is chosen. */
export interface SetBuilderGroup {
  readonly name: string;
  readonly parts: readonly SetBuilderPart[];
  readonly chosen: SetBuilderPart;
}
