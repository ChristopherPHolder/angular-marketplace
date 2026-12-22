import { DOCUMENT, Service, inject } from '@angular/core';
import { Picture, resizedTo } from '@marketplace/core/media/util';
import {
  FINGERPRINT_HEIGHT,
  FINGERPRINT_WIDTH,
  Fingerprint,
  Fingerprints,
  fingerprintOf,
} from '@marketplace/operations/moderation/util';

/** As small as the media host makes them. We only need 72 pixels. */
const SMALLEST = 160;

/**
 * Fingerprints of pictures, made in the browser. Pictures it can't read, such
 * as those of another host, have none.
 */
@Service()
export class PicturePrints {
  private readonly document = inject(DOCUMENT);
  private readonly known = new Map<string, Promise<Fingerprint | undefined>>();

  async of(pictures: readonly Picture[]): Promise<Fingerprints> {
    const addresses = [...new Set(pictures.map(({ src }) => src))];
    const prints = await Promise.all(
      addresses.map(async (src) => {
        const print = this.known.get(src) ?? this.read(src);
        this.known.set(src, print);
        return [src, await print] as const;
      }),
    );
    return new Map(
      prints.flatMap(([src, print]) => (print ? [[src, print]] : [])),
    );
  }

  private async read(src: string): Promise<Fingerprint | undefined> {
    const { defaultView: window } = this.document;
    const canvas = this.document.createElement('canvas');
    if (!window || !canvas.getContext) return undefined;
    const image = this.document.createElement('img');
    image.crossOrigin = 'anonymous';
    image.src = resizedTo(src, SMALLEST);
    canvas.width = FINGERPRINT_WIDTH;
    canvas.height = FINGERPRINT_HEIGHT;
    const context = canvas.getContext('2d', { willReadFrequently: true });
    try {
      await image.decode();
      context?.drawImage(image, 0, 0, canvas.width, canvas.height);
      const drawn = context?.getImageData(0, 0, canvas.width, canvas.height);
      return drawn && fingerprintOf(drawn.data);
    } catch {
      return undefined;
    }
  }
}
