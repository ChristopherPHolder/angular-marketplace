import { Effect } from 'effect';
import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import type { MediaSource } from '@marketplace/core/media/contract';
import { UploadRequest, checkFile } from '@marketplace/core/media/util';
import { Conflict, Invalid, NotFound } from '@marketplace/core/sources/util';
import {
  MediaHostConnection,
  fromImage,
} from '@marketplace/sources/media-host/connection';

/** Lets people upload straight to the media host. */
export function createMediaHostMediaSource(
  market: MarketConfiguration,
  connection: MediaHostConnection,
): MediaSource {
  const account = connection.account(market);
  /** What was announced, to compare it with what came. */
  const announced = new Map<string, UploadRequest>();

  const discard = (id: string) =>
    Effect.suspend(() => {
      announced.delete(id);
      return account.discard(id);
    });

  return {
    prepareUpload: Effect.fnUntraced(function* ({ name, type, size }) {
      const problem = checkFile({ name, type, size });
      if (problem) {
        return yield* new Invalid({
          message: problem.text
            .replace('{name}', name)
            .replace('{max}', String(problem.values['max'])),
        });
      }
      const { ticket, upload_url } = yield* account.announce({
        filename: name,
        mime: type,
        bytes: size,
      });
      announced.set(ticket, { name, type, size });
      return { id: ticket, url: upload_url };
    }),
    finishUpload: Effect.fnUntraced(function* (id) {
      const request = announced.get(id);
      if (!request) {
        return yield* new NotFound({
          message: `Nobody announced the upload ${id}`,
        });
      }
      const arrival = yield* account.arrival(id);
      if (arrival.state === 'waiting') {
        return yield* new Conflict({
          message: `${request.name} didn't arrive yet`,
        });
      }
      if (arrival.mime !== request.type || arrival.bytes !== request.size) {
        yield* discard(id);
        return yield* new Invalid({
          message: `What arrived isn't the ${request.name} that was announced`,
        });
      }
      announced.delete(id);
      return fromImage(arrival.image);
    }),
    remove: discard,
  };
}
