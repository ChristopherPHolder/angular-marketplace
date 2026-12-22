import { ApiError } from '@marketplace/core/api/util';
import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import type { MediaSource } from '@marketplace/core/media/contract';
import { UploadRequest, checkFile } from '@marketplace/core/media/util';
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

  const discard = async (id: string) => {
    announced.delete(id);
    await account.discard(id);
  };

  return {
    async prepareUpload({ name, type, size }) {
      const problem = checkFile({ name, type, size });
      if (problem)
        throw new ApiError(
          422,
          problem.text
            .replace('{name}', name)
            .replace('{max}', String(problem.values['max'])),
        );
      const { ticket, upload_url } = await account.announce({
        filename: name,
        mime: type,
        bytes: size,
      });
      announced.set(ticket, { name, type, size });
      return { id: ticket, url: upload_url };
    },
    async finishUpload(id) {
      const request = announced.get(id);
      if (!request)
        throw new ApiError(404, `Nobody announced the upload ${id}`);
      const arrival = await account.arrival(id);
      if (arrival.state === 'waiting')
        throw new ApiError(409, `${request.name} didn't arrive yet`);
      if (arrival.mime !== request.type || arrival.bytes !== request.size) {
        await discard(id);
        throw new ApiError(
          422,
          `What arrived isn't the ${request.name} that was announced`,
        );
      }
      announced.delete(id);
      return fromImage(arrival.image);
    },
    remove: discard,
  };
}
