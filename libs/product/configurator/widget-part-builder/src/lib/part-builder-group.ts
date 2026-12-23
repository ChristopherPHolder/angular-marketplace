import { PartBuilderPart } from './part-builder-options';

/** Parts of one kind, and the one that is chosen. */
export interface PartBuilderGroup {
  readonly name: string;
  readonly parts: readonly PartBuilderPart[];
  readonly chosen: PartBuilderPart;
}
