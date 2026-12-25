import type { Effect } from 'effect';
import type { SourceError } from '@marketplace/core/sources/util';
import {
  Picture,
  UploadRequest,
  UploadTicket,
} from '@marketplace/core/media/util';

/** Whatever stores images and makes them smaller. */
export interface MediaSource {
  /** Gives the browser one place to send one file to, for a short time. */
  prepareUpload(
    request: UploadRequest & { readonly market: string },
  ): Effect.Effect<UploadTicket, SourceError>;
  /** Looks at what arrived. Fails when it isn't what was announced. */
  finishUpload(id: string): Effect.Effect<Picture, SourceError>;
  remove(id: string): Effect.Effect<void, SourceError>;
}
