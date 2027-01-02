import { Duration, Effect, Schema } from 'effect';
import { Tool, Toolkit } from 'effect/ai';
import { HttpServerRequest } from 'effect/http';
import { IMAGE_RULES } from '@marketplace/core/media/util';
import {
  Invalid,
  NotFound,
  NotSignedIn,
  StaysUp,
  textUpTo,
} from '@marketplace/server/http';
import { MediaStore } from '@marketplace/server/media';
import { CurrentVisitor, signedIn } from '@marketplace/server/session';
import { fileFrom } from './from-outside';
import { ownAddress } from './own-address';

/** Where a person drops a picture for their agent. */
const PAGE = 'add-picture';
const LARGEST = IMAGE_RULES.maxMegabytes * 1024 * 1024;
/** Somebody has to find the picture first. */
const WAITS = Duration.hours(1);

const Picture = Schema.Struct({
  src: Schema.String,
  alt: Schema.String,
  width: Schema.Int,
  height: Schema.Int,
});

/** How ChatGPT hands over a file: it fills this in itself. */
const ChatFile = Schema.Struct({
  download_url: Schema.String,
  file_id: Schema.String,
  mime_type: Schema.optionalKey(Schema.String),
  file_name: Schema.optionalKey(Schema.String),
});

export const pictureTools = Toolkit.make(
  Tool.make('add_picture', {
    description:
      'Brings a picture here, so that pages can show it: a photo of the person, or one from the web. The answer has the `picture` as listings, exercises and everything else here take it. If you can’t hand over the file, call this without `file`, `from` and `upload`: you get a `page` where the person drops the picture, and call this again with the `upload` once they did. You don’t need this to look at a picture yourself.',
    parameters: Schema.Struct({
      file: Schema.optionalKey(ChatFile).annotate({
        description:
          'A file from the chat, where your program can hand one over',
      }),
      from: Schema.optionalKey(textUpTo(4000, 1)).annotate({
        description: 'The https address of a picture on the web',
      }),
      upload: Schema.optionalKey(Schema.String).annotate({
        description: 'The upload you started, once the picture is there',
      }),
      alt: Schema.optionalKey(textUpTo(500)).annotate({
        description: 'What is on it, for people who can’t see it',
      }),
    }),
    success: Schema.Struct({
      picture: Schema.optionalKey(Picture),
      upload: Schema.optionalKey(
        Schema.Struct({
          upload: Schema.String,
          /** For the person. */
          page: Schema.String,
          /** For whoever has the file and can send it: `PUT`, with its type. */
          sendTo: Schema.String,
          minutes: Schema.Finite,
        }),
      ),
    }),
    failure: Schema.Union([Invalid, NotFound, NotSignedIn]),
    dependencies: [CurrentVisitor, HttpServerRequest.HttpServerRequest],
  })
    .annotate(Tool.Destructive, false)
    .annotate(Tool.Meta, { 'openai/fileParams': ['file'] }),
);

export const pictureToolHandlers = pictureTools.toLayer(
  Effect.gen(function* () {
    const store = yield* MediaStore;
    const staysUp = yield* StaysUp;

    return pictureTools.of({
      add_picture: Effect.fnUntraced(function* (asked) {
        const { user } = yield* signedIn;
        const { file, from, upload, alt = '' } = asked;
        if (upload) {
          const picture = yield* store.finish(user.id, upload);
          return { picture: { ...picture, alt } };
        }
        const address = file?.download_url ?? from;
        if (address) {
          const bytes = yield* Effect.tryPromise({
            try: () => fileFrom(address, LARGEST, staysUp),
            catch: (error) =>
              new Invalid({
                message: `We couldn’t get the picture from there: ${(error as Error).message}`,
              }),
          });
          return { picture: { ...(yield* store.add(bytes)), alt } };
        }
        const { id, url } = yield* store.prepare(
          user.id,
          { name: 'picture.jpg', type: 'image/jpeg', size: LARGEST },
          WAITS,
        );
        const here = yield* ownAddress;
        return {
          upload: {
            upload: id,
            page: `${here}/${PAGE}?upload=${id}`,
            sendTo: `${here}${url}`,
            minutes: Duration.toMinutes(WAITS),
          },
        };
      }),
    });
  }),
);
