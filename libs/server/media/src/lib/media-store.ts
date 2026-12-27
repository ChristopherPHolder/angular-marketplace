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

const TICKET_LENGTH = Duration.toMillis('10 minutes');

interface Announced {
  readonly ownerId: string;
  readonly request: UploadRequest;
  readonly until: number;
}

export interface StoredImage extends ImageFacts {
  readonly file: Buffer;
}

/** An upload as it is kept, with its file as base64. */
export type SavedImage = ImageFacts & { readonly file: string };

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
    ) => Effect.Effect<UploadTicket, Invalid>;
    readonly receive: (
      id: string,
      file: Buffer,
    ) => Effect.Effect<void, NotFound | Invalid>;
    readonly finish: (
      ownerId: string,
      id: string,
    ) => Effect.Effect<Picture, NotFound>;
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
        const images = new Map<string, StoredImage>(
          saved
            .entries()
            .map(([id, image]) => [
              id,
              { ...image, file: Buffer.from(image.file, 'base64') },
            ]),
        );

        const makeRoom = () => {
          let total = 0;
          // The newest first, so the oldest are the ones that don't fit.
          for (const [id, { file }] of [...images].reverse()) {
            total += file.length;
            if (total <= maxBytes) continue;
            images.delete(id);
            saved.delete(id);
          }
        };

        const forgetOldTickets = (now: number) => {
          for (const [id, { until }] of announced.entries()) {
            if (until > now) continue;
            announced.delete(id);
            images.delete(id);
            saved.delete(id);
          }
        };

        return MediaStore.of({
          prepare: Effect.fn('MediaStore.prepare')(
            function* (ownerId, request) {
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
                until: now + TICKET_LENGTH,
              });
              return { id, url: addressOf(id) };
            },
          ),
          receive: Effect.fn('MediaStore.receive')(function* (id, file) {
            const now = yield* Clock.currentTimeMillis;
            const ticket = announced.get(id);
            if (!ticket || ticket.until <= now || images.has(id)) {
              return yield* startAgain();
            }
            const facts = readImage(file);
            if (!facts || file.length > ticket.request.size) {
              return yield* new Invalid({
                message: "This isn't an image we can use",
              });
            }
            images.set(id, { ...facts, file });
            saved.set(id, { ...facts, file: file.toString('base64') });
            makeRoom();
          }),
          finish: Effect.fn('MediaStore.finish')(function* (ownerId, id) {
            const image = images.get(id);
            if (!image || announced.get(id)?.ownerId !== ownerId) {
              return yield* startAgain();
            }
            announced.delete(id);
            const { width, height } = image;
            return { src: addressOf(id), alt: '', width, height };
          }),
          find: (id) =>
            Effect.sync(() => (announced.get(id) ? undefined : images.get(id))),
        });
      }),
    );
}

const addressOf = (id: string) => `/api/media/files/${id}`;

const startAgain = () => new NotFound({ message: 'Start the upload again' });
