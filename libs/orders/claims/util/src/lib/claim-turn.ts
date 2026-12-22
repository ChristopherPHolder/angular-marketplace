import { Claim, whoseTurn } from '@marketplace/entities/claim/model';

/** Where a claim stands, for the person who opened it. */
export interface ClaimTurn {
  /** In English, for the `text` pipe. */
  readonly text: string;
  readonly tone: 'info' | 'success' | 'warning';
  /** Until when somebody has to do something, while it still matters. */
  readonly until?: string;
  /** The seller took too long, so somebody neutral can decide. */
  readonly canEscalate: boolean;
}

/** Says who has to do something now, and what happens when they don’t. */
export function turnOf(
  claim: Pick<Claim, 'status' | 'answerBy'>,
  now = new Date(),
): ClaimTurn {
  const isLate = Date.parse(claim.answerBy) < now.getTime();
  switch (whoseTurn(claim)) {
    case 'seller':
      return isLate
        ? {
            text: 'The seller took too long. You can ask us to decide.',
            tone: 'warning',
            canEscalate: claim.status === 'waiting-for-seller',
          }
        : {
            text: 'The seller has to answer. If they don’t, we decide.',
            tone: 'info',
            until: claim.answerBy,
            canEscalate: false,
          };
    case 'buyer':
      return {
        text: isLate
          ? 'We still need your answer. Without it, we decide with what we have.'
          : 'The seller has a question or an offer for you. Please answer.',
        tone: 'warning',
        until: isLate ? undefined : claim.answerBy,
        canEscalate: true,
      };
    case 'us':
      return {
        text: 'We look at what both of you said, and decide within two days.',
        tone: 'info',
        canEscalate: false,
      };
    case 'nobody':
      return {
        text:
          claim.status === 'withdrawn'
            ? 'You took it back, so nothing happens any more.'
            : 'It is decided.',
        tone: 'success',
        canEscalate: false,
      };
  }
}
