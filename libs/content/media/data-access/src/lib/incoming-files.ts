import {
  Service,
  computed,
  effect,
  inject,
  signal,
  untracked,
} from '@angular/core';
import { Uploads } from '@marketplace/core/media/data-access';
import { Upload } from '@marketplace/core/media/util';
import { MediaAsset } from '@marketplace/entities/media-asset/model';
import { MediaStore } from './media-store';

/** Where files go when nobody says a folder. */
const FOLDER = 'Files';

/**
 * Pictures somebody sends into the library. Each becomes a file of it as soon
 * as it arrives. Put it in the `providers` of whoever takes them, with
 * `Uploads`.
 */
@Service({ autoProvided: false })
export class IncomingFiles {
  readonly uploads = inject(Uploads);
  readonly folder = signal('');

  private readonly store = inject(MediaStore);
  private readonly sizes = new Map<string, number>();
  private readonly kept = new Set<Upload>();
  private readonly added = signal<readonly MediaAsset[]>([]);
  /** What is in the library now, in the order it arrived. */
  readonly files = this.added.asReadonly();
  private readonly arrived = computed(() =>
    this.uploads.all().filter((one) => one.picture()),
  );

  constructor() {
    effect(() => {
      const arrived = this.arrived();
      untracked(() => arrived.forEach((upload) => void this.keep(upload)));
    });
  }

  add(files: readonly File[]): void {
    for (const { name, size } of files) this.sizes.set(name, size);
    this.uploads.add(files);
  }

  private async keep(upload: Upload): Promise<void> {
    const picture = upload.picture();
    if (!picture || this.kept.has(upload)) return;
    this.kept.add(upload);
    const file = await this.store.add(
      { picture, name: upload.name, bytes: this.sizes.get(upload.name) ?? 0 },
      this.folder().trim() || FOLDER,
    );
    this.added.update((all) => [...all, file]);
  }
}
