import { Service } from '@angular/core';

export interface SendOptions {
  /** From 0 to 1. */
  readonly onProgress: (share: number) => void;
  readonly signal: AbortSignal;
}

/** Sends a file and says how far it is, which `fetch` can't. */
@Service()
export class FileSender {
  send(url: string, file: Blob, { onProgress, signal }: SendOptions) {
    return new Promise<void>((resolve, reject) => {
      const request = new XMLHttpRequest();
      const fail = () => reject(new Error(`Upload failed: ${request.status}`));
      request.upload.onprogress = ({ loaded, total }) =>
        onProgress(total ? loaded / total : 0);
      request.onload = () =>
        request.status >= 200 && request.status < 300 ? resolve() : fail();
      request.onerror = fail;
      request.onabort = fail;
      signal.addEventListener('abort', () => request.abort(), { once: true });
      request.open('PUT', url);
      if (file.type) request.setRequestHeader('Content-Type', file.type);
      request.send(file);
    });
  }
}
