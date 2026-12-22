import type { Image } from './formats';

/** What we say about a file before it comes. */
export interface FileAnnouncement {
  readonly filename: string;
  readonly mime: string;
  readonly bytes: number;
}

export interface UploadTicketRecord {
  readonly ticket: string;
  /** Where the browser sends the file. Whoever knows it may do so, until it expires. */
  readonly upload_url: string;
  readonly expires_ms: number;
}

/** What became of it. They look into the file, and don't believe what we said. */
export type UploadState =
  | { readonly state: 'waiting' }
  | {
      readonly state: 'stored';
      readonly mime: string;
      readonly bytes: number;
      readonly image: Image;
    };
