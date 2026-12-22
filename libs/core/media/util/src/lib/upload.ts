import { Signal } from '@angular/core';
import { Picture } from './picture';

export type UploadState = 'waiting' | 'sending' | 'done' | 'failed';

/** A file on its way to us. */
export interface Upload {
  readonly name: string;
  readonly state: Signal<UploadState>;
  /** From 0 to 1. */
  readonly progress: Signal<number>;
  /** Once it is done. */
  readonly picture: Signal<Picture | undefined>;
}

/** Where to send a file. It goes straight to the media host, not through our server. */
export interface UploadTicket {
  readonly id: string;
  readonly url: string;
}

/** What the backend has to know before it lets somebody upload. */
export interface UploadRequest {
  readonly name: string;
  readonly type: string;
  /** In bytes. */
  readonly size: number;
}
