import { DOCUMENT, Service, inject } from '@angular/core';
import { Size } from '@marketplace/toolkit/geometry';

export interface PictureOrder {
  /** Where the picture in the drawing comes from. */
  readonly source: string;
  /** Of the new file, in pixels. */
  readonly size: Size;
  readonly name: string;
  /** Such as `image/webp`. */
  readonly type: string;
  /** From 0 to 1, for the types that lose something. */
  readonly quality?: number;
}

/** Makes a file of what an SVG shows. Only in a browser. */
@Service()
export class PictureMaker {
  private readonly document = inject(DOCUMENT);

  async make(
    drawing: SVGSVGElement,
    { source, size, name, type, quality }: PictureOrder,
  ): Promise<File> {
    const copy = drawing.cloneNode(true) as SVGSVGElement;
    copy.setAttribute('width', String(size.width));
    copy.setAttribute('height', String(size.height));
    copy.removeAttribute('style');
    // A drawing that is an image itself can't load anything from elsewhere.
    const inside = await this.insideOf(source);
    for (const image of copy.querySelectorAll('image')) {
      image.setAttribute('href', inside);
    }
    const text = new XMLSerializer().serializeToString(copy);
    const image = this.document.createElement('img');
    image.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(text)}`;
    await image.decode();

    const canvas = this.document.createElement('canvas');
    canvas.width = size.width;
    canvas.height = size.height;
    const context = canvas.getContext('2d');
    if (!context) throw new Error('This browser can’t draw');
    // JPEG has no transparency, and would make it black.
    if (type === 'image/jpeg') {
      context.fillStyle = '#ffffff';
      context.fillRect(0, 0, size.width, size.height);
    }
    context.drawImage(image, 0, 0, size.width, size.height);
    const blob = await new Promise<Blob | null>((resolve) =>
      canvas.toBlob(resolve, type, quality),
    );
    if (!blob) throw new Error(`This browser can’t make a file of ${type}`);
    // Some browsers make a PNG of what they don't know.
    return new File([blob], name, { type: blob.type });
  }

  private async insideOf(source: string): Promise<string> {
    if (source.startsWith('data:')) return source;
    const answer = await fetch(source);
    if (!answer.ok) throw new Error(`There is no picture at ${source}`);
    const file = await answer.blob();
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(String(reader.result));
      reader.onerror = () => reject(reader.error);
      reader.readAsDataURL(file);
    });
  }
}
