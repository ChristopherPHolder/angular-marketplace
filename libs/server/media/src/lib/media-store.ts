import { randomUUID } from 'node:crypto';
import {
  Picture,
  UploadRequest,
  UploadTicket,
  checkFile,
} from '@marketplace/core/media/util';
import { HttpError } from '@marketplace/server/http';
import { Records } from '@marketplace/toolkit/storage';
import { ImageFacts, readImage } from './read-image';

const TICKET_LENGTH = 10 * 60 * 1000;

interface Announced {
  readonly ownerId: string;
  readonly request: UploadRequest;
  readonly until: number;
}

export interface StoredImage extends ImageFacts {
  readonly file: Buffer;
}

/** A finished upload, with its file as base64. */
export type SavedImage = ImageFacts & { readonly file: string };

/** Uploaded images. The oldest go first when it is full. */
export class MediaStore {
  private readonly announced = new Map<string, Announced>();
  private readonly images = new Map<string, StoredImage>();

  constructor(
    private readonly maxBytes = 200 * 1024 * 1024,
    private readonly now: () => number = Date.now,
    private readonly saved?: Records<SavedImage>,
  ) {
    for (const [id, image] of saved?.entries() ?? []) {
      this.images.set(id, {
        ...image,
        file: Buffer.from(image.file, 'base64'),
      });
    }
  }

  /** @returns an address nobody can guess, for this one file */
  prepare(ownerId: string, request: UploadRequest): UploadTicket {
    const problem = checkFile(request);
    if (problem) throw new HttpError(422, 'We only take images up to 20 MB');
    this.forgetOldTickets();
    const id = randomUUID();
    const until = this.now() + TICKET_LENGTH;
    this.announced.set(id, { ownerId, request, until });
    return { id, url: `/api/media/files/${id}` };
  }

  receive(id: string, file: Buffer): void {
    const ticket = this.announced.get(id);
    if (!ticket || ticket.until <= this.now() || this.images.has(id)) {
      throw new HttpError(404, 'Start the upload again');
    }
    const facts = readImage(file);
    if (!facts || file.length > ticket.request.size) {
      throw new HttpError(422, "This isn't an image we can use");
    }
    this.images.set(id, { ...facts, file });
    this.makeRoom();
  }

  finish(ownerId: string, id: string): Picture {
    const ticket = this.announced.get(id);
    const image = this.images.get(id);
    if (!image || ticket?.ownerId !== ownerId) {
      throw new HttpError(404, 'Start the upload again');
    }
    this.announced.delete(id);
    this.saved?.set(id, { ...image, file: image.file.toString('base64') });
    const { width, height } = image;
    return { src: `/api/media/files/${id}`, alt: '', width, height };
  }

  /** Only what was finished. */
  find(id: string): StoredImage | undefined {
    return this.announced.has(id) ? undefined : this.images.get(id);
  }

  private makeRoom(): void {
    let total = 0;
    // The newest first, so the oldest are the ones that don't fit.
    for (const [id, { file }] of [...this.images].reverse()) {
      total += file.length;
      if (total <= this.maxBytes) continue;
      this.images.delete(id);
      this.saved?.delete(id);
    }
  }

  private forgetOldTickets(): void {
    for (const [id, { until }] of this.announced) {
      if (until > this.now()) continue;
      this.announced.delete(id);
      this.images.delete(id);
    }
  }
}
