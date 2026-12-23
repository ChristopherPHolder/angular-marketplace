/** Something an assistant was taught to answer. */
export interface TaughtAnswer {
  readonly question: string;
  readonly answer: string;
}

export interface AssistantReply {
  readonly answer: string | undefined;
  /** How much of the taught question was asked, from 0 to 1. */
  readonly confidence: number;
}

const wordsOf = (text: string) =>
  new Set(
    text
      .toLowerCase()
      .split(/[^\p{L}\p{N}]+/u)
      .filter((word) => word.length > 2),
  );

function overlap(taught: ReadonlySet<string>, asked: ReadonlySet<string>) {
  const shared = [...taught].filter((word) => asked.has(word)).length;
  return shared / (new Set([...taught, ...asked]).size || 1);
}

/**
 * The taught answer closest to what was asked. Below `atLeast` the assistant
 * says nothing, so that a person takes over.
 */
export function assistantReply(
  asked: string,
  taught: readonly TaughtAnswer[],
  atLeast = 0.4,
): AssistantReply {
  const words = wordsOf(asked);
  const [best] = taught
    .map(({ question, answer }) => ({
      answer,
      confidence: overlap(wordsOf(question), words),
    }))
    .toSorted((one, other) => other.confidence - one.confidence);
  const confidence = best?.confidence ?? 0;
  return {
    answer: confidence >= atLeast ? best?.answer : undefined,
    confidence,
  };
}
