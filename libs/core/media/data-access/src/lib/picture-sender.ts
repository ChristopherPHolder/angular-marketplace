import { Service, inject } from '@angular/core';
import { ApiClient } from '@marketplace/core/api/util';
import {
  Picture,
  UploadRequest,
  UploadTicket,
} from '@marketplace/core/media/util';
import { FileSender, SendOptions } from './file-sender';

/** Sends one file and waits for the picture it becomes. For several, see `Uploads`. */
@Service()
export class PictureSender {
  private readonly api = inject(ApiClient);
  private readonly files = inject(FileSender);

  async send(
    file: File,
    {
      onProgress = () => undefined,
      signal = new AbortController().signal,
    }: Partial<SendOptions> = {},
  ): Promise<Picture> {
    const { name, type, size } = file;
    const request: UploadRequest = { name, type, size };
    const { id, url } = await this.api.post<UploadTicket>(
      'media/uploads',
      request,
    );
    signal.throwIfAborted();
    await this.files.send(url, file, { onProgress, signal });
    return this.api.post<Picture>(`media/uploads/${id}/finish`);
  }
}
