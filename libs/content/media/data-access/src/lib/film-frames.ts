import { isPlatformBrowser } from '@angular/common';
import { DOCUMENT, PLATFORM_ID, Service, inject } from '@angular/core';

/** Takes still pictures out of a film. Only in a browser. */
@Service()
export class FilmFrames {
  private readonly document = inject(DOCUMENT);
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));

  /**
   * One after the other, as soon as each is there. Stops early when the film
   * comes from somewhere that doesn't allow it, or when `signal` says so.
   */
  async *strip(
    address: string,
    moments: readonly number[],
    { height, signal }: { height: number; signal: AbortSignal },
  ): AsyncGenerator<string> {
    try {
      const film = await this.open(address);
      for (const moment of moments) {
        if (signal.aborted) return;
        yield (await this.draw(film, moment, height)).toDataURL(
          'image/jpeg',
          0.6,
        );
      }
    } catch {
      // The film can still be cut without small pictures below it.
    }
  }

  /** One moment in full size, to be the picture of the film. */
  async take(address: string, moment: number, name: string): Promise<File> {
    const film = await this.open(address);
    const canvas = await this.draw(film, moment, film.videoHeight);
    const blob = await new Promise<Blob | null>((resolve) =>
      canvas.toBlob(resolve, 'image/jpeg', 0.9),
    );
    if (!blob) throw new Error('This browser can’t draw');
    return new File([blob], name, { type: blob.type });
  }

  private async open(address: string): Promise<HTMLVideoElement> {
    // On a server no film ever loads, and the page would wait for it.
    if (!this.isBrowser) throw new Error('Only a browser reads films');
    const film = this.document.createElement('video');
    film.muted = true;
    film.preload = 'auto';
    film.crossOrigin = 'anonymous';
    film.src = address;
    await once(film, 'loadeddata');
    return film;
  }

  private async draw(
    film: HTMLVideoElement,
    moment: number,
    height: number,
  ): Promise<HTMLCanvasElement> {
    const isThere = once(film, 'seeked');
    film.currentTime = moment;
    await isThere;
    const canvas = this.document.createElement('canvas');
    canvas.height = height;
    canvas.width = Math.round(
      (height * film.videoWidth) / Math.max(1, film.videoHeight),
    );
    canvas.getContext('2d')?.drawImage(film, 0, 0, canvas.width, canvas.height);
    return canvas;
  }
}

function once(film: HTMLVideoElement, event: string): Promise<void> {
  return new Promise((resolve, reject) => {
    film.addEventListener(event, () => resolve(), { once: true });
    film.addEventListener(
      'error',
      () => reject(new Error('The film can’t be read')),
      { once: true },
    );
  });
}
