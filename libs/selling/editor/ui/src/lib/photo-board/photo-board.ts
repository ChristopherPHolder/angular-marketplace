import {
  Component,
  computed,
  effect,
  inject,
  input,
  model,
  output,
  signal,
  untracked,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { MediaImage, PictureUploads } from '@marketplace/core/media/ui';
import { Picture, Upload } from '@marketplace/core/media/util';
import { Badge } from '@marketplace/design-system/badge';
import { Button } from '@marketplace/design-system/button';
import { Dialog } from '@marketplace/design-system/dialog';
import { DragList } from '@marketplace/design-system/drag-list';
import { EditedPhoto, PhotoEditor } from '../photo-editor/photo-editor';

/** More than that, and nobody looks at them. */
const MOST = 20;

/** All photos of a listing: add, put in order, cut, describe. The first one is on every card. */
@Component({
  selector: 'selling-photo-board',
  imports: [
    Badge,
    Button,
    Dialog,
    DragList,
    MediaImage,
    PhotoEditor,
    PictureUploads,
    TextPipe,
  ],
  templateUrl: './photo-board.html',
  styleUrl: './photo-board.scss',
})
export class PhotoBoard {
  private readonly texts = inject(Texts);

  readonly photos = model.required<readonly Picture[]>();
  /** New ones on their way to us. Whoever sends them gives them to us. */
  readonly uploads = input<readonly Upload[]>([]);
  readonly added = output<readonly File[]>();
  /** Not wanted any more, or among the photos now. */
  readonly uploadRemoved = output<Upload>();
  readonly retried = output<Upload>();

  protected readonly room = computed(() => MOST - this.photos().length);
  protected readonly edited = signal<Picture | undefined>(undefined);
  /** Cut photos on their way: the name of the file, and what it takes the place of. */
  private readonly cuts = new Map<string, { src: string; alt: string }>();

  constructor() {
    effect(() => {
      for (const upload of this.uploads()) {
        const picture = upload.picture();
        if (!picture) continue;
        untracked(() => {
          this.place(upload.name, picture);
          this.uploadRemoved.emit(upload);
        });
      }
    });
  }

  protected readonly handleOf = ({ alt }: Picture) =>
    this.texts.text('Move {name}', { name: this.nameOf(alt) });

  protected readonly placeOf = (
    { alt }: Picture,
    place: number,
    count: number,
  ) =>
    this.texts.text('{name}, {place} of {count}', {
      name: this.nameOf(alt),
      place,
      count,
    });

  protected save({ alt, part }: EditedPhoto): void {
    const photo = this.edited();
    this.edited.set(undefined);
    if (!photo) return;
    if (part) {
      const name = `cut-${Date.now()}.jpg`;
      this.cuts.set(name, { src: photo.src, alt });
      this.added.emit([new File([part], name, { type: part.type })]);
      return;
    }
    this.photos.update((all) =>
      all.map((one) => (one === photo ? { ...one, alt } : one)),
    );
  }

  protected remove(photo: Picture): void {
    this.photos.update((all) => all.filter((one) => one !== photo));
  }

  protected putFirst(photo: Picture): void {
    this.photos.update((all) => [photo, ...all.filter((one) => one !== photo)]);
  }

  /** At the end, or where the one it was cut from stood. */
  private place(name: string, picture: Picture): void {
    const cut = this.cuts.get(name);
    this.cuts.delete(name);
    this.photos.update((all) =>
      cut && all.some(({ src }) => src === cut.src)
        ? all.map((one) =>
            one.src === cut.src ? { ...picture, alt: cut.alt } : one,
          )
        : // The name of a file says nothing about what is on it.
          [...all, { ...picture, alt: cut?.alt ?? '' }],
    );
  }

  private nameOf(alt: string): string {
    return alt || this.texts.text('photo without words');
  }
}
