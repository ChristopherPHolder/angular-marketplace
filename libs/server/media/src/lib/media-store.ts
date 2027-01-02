import { randomUUID } from 'node:crypto';
import { Clock, Context, Duration, Effect, Layer } from 'effect';
import {
  Picture,
  UploadRequest,
  UploadTicket,
  checkFile,
} from '@marketplace/core/media/util';
import { Invalid, NotFound } from '@marketplace/server/http';
import { KeptData } from '@marketplace/server/storage';
import { ImageFacts, readImage } from './read-image';

const TICKET_LENGTH = Duration.minutes(10);

/** Each file has records of its own: who wants one picture reads only that. */
export const PICTURE_FILES = 'media/file/';
/** Fits into a record everywhere: D1 takes 2 MB, and base64 makes a third more. */
const PIECE = 1_200_000;

interface Announced {
  readonly ownerId: string;
  readonly request: UploadRequest;
  readonly until: number;
}

export interface StoredImage extends ImageFacts {
  readonly file: Buffer;
}

/** What is known about an upload. Its file is next to it, in pieces of base64. */
interface SavedImage extends ImageFacts {
  readonly size: number;
}

export interface MediaStoreOptions {
  readonly maxBytes?: number;
}

/** Uploaded images. The oldest go first when it is full. */
export class MediaStore extends Context.Service<
  MediaStore,
  {
    /** @returns an address nobody can guess, for this one file */
    readonly prepare: (
      ownerId: string,
      request: UploadRequest,
      lasts?: Duration.Duration,
    ) => Effect.Effect<UploadTicket, Invalid>;
    readonly receive: (
      id: string,
      file: Buffer,
    ) => Effect.Effect<void, NotFound | Invalid>;
    readonly finish: (
      ownerId: string,
      id: string,
    ) => Effect.Effect<Picture, NotFound>;
    /** A file that is here already. */
    readonly add: (file: Buffer) => Effect.Effect<Picture, Invalid>;
    /** Only what was finished. */
    readonly find: (id: string) => Effect.Effect<StoredImage | undefined>;
  }
>()('marketplace/server/media/MediaStore') {
  static readonly layer = ({
    maxBytes = 200 * 1024 * 1024,
  }: MediaStoreOptions = {}) =>
    Layer.effect(
      MediaStore,
      Effect.gen(function* () {
        const kept = yield* KeptData;
        const saved = kept.records<SavedImage>('media');
        // A file comes with one request and is finished with the next, so
        // both are kept from the start. Nobody sees it while its ticket is there.
        const announced = kept.records<Announced>('media/announced');
        const piecesOf = (id: string) =>
          kept.records<string>(`${PICTURE_FILES}${id}`);

        const remove = (id: string) => {
          saved.delete(id);
          const pieces = piecesOf(id);
          for (const [key] of pieces.entries()) pieces.delete(key);
        };

        const keep = (id: string, file: Buffer): ImageFacts | undefined => {
          const facts = readImage(file);
          if (!facts) return undefined;
          const pieces = piecesOf(id);
          for (let at = 0; at < file.length; at += PIECE) {
            const piece = file.subarray(at, at + PIECE);
            pieces.set(`${at / PIECE}`, piece.toString('base64'));
          }
          saved.set(id, { ...facts, size: file.length });
          makeRoom();
          return facts;
        };

        const makeRoom = () => {
          let total = 0;
          // The newest first, so the oldest are the ones that don't fit.
          for (const [id, { size }] of [...saved.entries()].reverse()) {
            total += size;
            if (total > maxBytes) remove(id);
          }
        };

        const forgetOldTickets = (now: number) => {
          for (const [id, { until }] of announced.entries()) {
            if (until > now) continue;
            announced.delete(id);
            remove(id);
          }
        };

        return MediaStore.of({
          prepare: Effect.fn('MediaStore.prepare')(function* (
            ownerId,
            request,
            lasts = TICKET_LENGTH,
          ) {
            if (checkFile(request)) {
              return yield* new Invalid({
                message: 'We only take images up to 20 MB',
              });
            }
            const now = yield* Clock.currentTimeMillis;
            forgetOldTickets(now);
            const id = randomUUID();
            announced.set(id, {
              ownerId,
              request,
              until: now + Duration.toMillis(lasts),
            });
            return { id, url: addressOf(id) };
          }),
          receive: Effect.fn('MediaStore.receive')(function* (id, file) {
            const now = yield* Clock.currentTimeMillis;
            const ticket = announced.get(id);
            if (!ticket || ticket.until <= now || saved.get(id)) {
              return yield* startAgain();
            }
            if (file.length > ticket.request.size || !keep(id, file)) {
              return yield* notAnImage();
            }
          }),
          finish: Effect.fn('MediaStore.finish')(function* (ownerId, id) {
            if (announced.get(id)?.ownerId !== ownerId) {
              return yield* startAgain();
            }
            const image = saved.get(id);
            if (!image) {
              return yield* new NotFound({
                message: 'The file isn’t here yet',
              });
            }
            announced.delete(id);
            return pictureOf(id, image);
          }),
          add: Effect.fn('MediaStore.add')(function* (file) {
            const id = randomUUID();
            const facts = keep(id, file);
            return facts ? pictureOf(id, facts) : yield* notAnImage();
          }),
          find: (id) =>
            Effect.sync(() => {
              const facts = announced.get(id) ? undefined : saved.get(id);
              if (!facts) return undefined;
              const { type, width, height } = facts;
              const pieces = piecesOf(id)
                .entries()
                .map(([, piece]) => Buffer.from(piece, 'base64'));
              return { type, width, height, file: Buffer.concat(pieces) };
            }),
        });
      }),
    );
}

const addressOf = (id: string) => `/api/media/files/${id}`;

const pictureOf = (id: string, { width, height }: ImageFacts): Picture => ({
  src: addressOf(id),
  alt: '',
  width,
  height,
});

const startAgain = () => new NotFound({ message: 'Start the upload again' });
const notAnImage = () =>
  new Invalid({ message: "This isn't an image we can use" });
