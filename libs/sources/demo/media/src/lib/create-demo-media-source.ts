import { Clock, Effect } from 'effect';
import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import type { MediaSource } from '@marketplace/core/media/contract';
import { UploadRequest, checkFile } from '@marketplace/core/media/util';
import {
  Conflict,
  Invalid,
  NotFound,
  SourceError,
} from '@marketplace/core/sources/util';

const MINUTES = 15;

/** What came in at the address of a ticket. */
export interface ArrivedFile {
  readonly type: string;
  /** In bytes. */
  readonly size: number;
  /** Where it can be seen, such as `/media/demo/12.jpg`. */
  readonly src: string;
  readonly width: number;
  readonly height: number;
}

export interface DemoMediaSource extends MediaSource {
  /** Whoever answers at the address of a ticket says here what arrived. */
  arrived(id: string, file: ArrivedFile): Effect.Effect<void, SourceError>;
}

interface Expected {
  readonly request: UploadRequest;
  readonly until: number;
  readonly file?: ArrivedFile;
}

/** Hands out places to upload to, and remembers what came. */
export function createDemoMediaSource(
  market: MarketConfiguration,
): DemoMediaSource {
  const uploads = new Map<string, Expected>();
  let last = 0;

  const expected = (id: string) =>
    Effect.suspend(() => {
      const upload = uploads.get(id);
      return upload
        ? Effect.succeed(upload)
        : new NotFound({ message: `Nobody announced the upload ${id}` });
    });

  return {
    prepareUpload: Effect.fnUntraced(function* (request) {
      const problem = checkFile(request);
      if (problem)
        return yield* new Invalid({
          message: problem.text.replace('{name}', request.name),
        });
      const now = yield* Clock.currentTimeMillis;
      const id = `${market.market}-${++last}`;
      uploads.set(id, { request, until: now + MINUTES * 60_000 });
      return { id, url: `/api/media/uploads/${id}` };
    }),
    arrived: Effect.fnUntraced(function* (id, file) {
      const now = yield* Clock.currentTimeMillis;
      const upload = yield* expected(id);
      if (now > upload.until) {
        uploads.delete(id);
        return yield* new Conflict({
          message: 'This place to upload to was only open for a short time',
        });
      }
      uploads.set(id, { ...upload, file });
    }),
    finishUpload: Effect.fnUntraced(function* (id) {
      const { request, file } = yield* expected(id);
      if (!file)
        return yield* new Conflict({
          message: `${request.name} didn't arrive yet`,
        });
      if (file.type !== request.type || file.size !== request.size) {
        uploads.delete(id);
        return yield* new Invalid({
          message: `What arrived isn't the ${request.name} that was announced`,
        });
      }
      const { src, width, height } = file;
      return { src, width, height, alt: '' };
    }),
    remove: (id) => Effect.map(expected(id), () => void uploads.delete(id)),
  };
}
