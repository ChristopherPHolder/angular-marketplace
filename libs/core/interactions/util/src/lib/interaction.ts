/** A moment a market can choose the behavior of. The libraries in `interactions/` define them. */
export interface Interaction<Choice extends string = string> {
  /** Such as `opening-a-listing`. */
  readonly name: string;
  readonly choices: readonly Choice[];
  /** Used when the market chose nothing, or something that doesn't exist. */
  readonly standard: Choice;
}

export function defineInteraction<const Choice extends string>(
  interaction: Interaction<Choice>,
): Interaction<Choice> {
  return interaction;
}
