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
  ): Promise<UploadTicket>;
  /** Looks at what arrived. Rejects when it isn't what was announced. */
  finishUpload(id: string): Promise<Picture>;
  remove(id: string): Promise<void>;
}
