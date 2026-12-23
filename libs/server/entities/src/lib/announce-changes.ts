import { FastifyBaseLogger } from 'fastify';
import { EntityChange } from './entity-routes';
import { followUp } from './follow-up';

export interface AnnounceOptions {
  /** Whoever wants to know: the people it is about, or an index. */
  readonly tell?: (change: EntityChange) => Promise<void>;
  readonly log: FastifyBaseLogger;
}

/** For `onChange`: tells people about a change, and about what follows from it. */
export function announceChanges({
  tell = async () => undefined,
  log,
}: AnnounceOptions) {
  return function announce(change: EntityChange): void {
    tell(change).catch((error: unknown) => log.error(error, 'telling people'));
    followUp(change).then(
      (changes) =>
        changes.forEach((next) => {
          keepWhatFollowed(next);
          announce(next);
        }),
      (error: unknown) => log.error(error, 'following up'),
    );
  };
}

/** Nobody did it: a parcel arrived, or money went back by itself. */
function keepWhatFollowed({ market, kind, item, before }: EntityChange): void {
  if (before) market.history.changed({ kind, item }, before);
  else market.history.created({ kind, item });
}
