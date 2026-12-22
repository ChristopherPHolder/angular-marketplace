import {
  Component,
  computed,
  effect,
  inject,
  input,
  output,
  signal,
  untracked,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Uploads } from '@marketplace/core/media/data-access';
import { PictureUploads } from '@marketplace/core/media/ui';
import { Upload } from '@marketplace/core/media/util';
import { FormField } from '@marketplace/design-system/form-field';
import { Input } from '@marketplace/design-system/input';
import { MediaStore } from '@marketplace/content/media/data-access';

/** Sends pictures into a folder. Each is there as soon as it arrives. */
@Component({
  selector: 'content-add-files',
  imports: [FormField, Input, PictureUploads, TextPipe],
  providers: [Uploads],
  template: `
    <ds-form-field [label]="'Folder' | text">
      <input dsInput maxlength="60" [attr.list]="listId" [(value)]="folder" />
    </ds-form-field>
    <datalist [id]="listId">
      @for (name of folders(); track name) {
        <option [value]="name"></option>
      }
    </datalist>
    <core-picture-uploads
      [most]="24"
      [uploads]="uploads.all()"
      (added)="add($event)"
      (removed)="uploads.remove($event)"
      (retried)="uploads.retry($event)"
    >
      {{ 'Drop pictures here, or choose some' | text }}
    </core-picture-uploads>
  `,
  styles: `
    :host {
      display: grid;
      gap: calc(var(--space) * 4);
    }
  `,
})
export class AddFiles {
  /** What there is already. A new name makes a new folder. */
  readonly folders = input.required<readonly string[]>();
  readonly into = input('');
  readonly added = output<void>();

  private readonly store = inject(MediaStore);
  protected readonly uploads = inject(Uploads);
  protected readonly listId = 'content-add-files-folders';
  protected readonly folder = signal('');
  private readonly sizes = new Map<string, number>();
  private readonly kept = new Set<Upload>();
  private readonly arrived = computed(() =>
    this.uploads.all().filter((one) => one.picture()),
  );

  constructor() {
    effect(() => this.folder.set(this.into() || this.folders()[0] || ''));
    effect(() => {
      const arrived = this.arrived();
      untracked(() => arrived.forEach((upload) => void this.keep(upload)));
    });
  }

  protected add(files: readonly File[]): void {
    for (const { name, size } of files) this.sizes.set(name, size);
    this.uploads.add(files);
  }

  private async keep(upload: Upload): Promise<void> {
    const picture = upload.picture();
    if (!picture || this.kept.has(upload)) return;
    this.kept.add(upload);
    await this.store.add(
      { picture, name: upload.name, bytes: this.sizes.get(upload.name) ?? 0 },
      this.folder().trim() || 'Files',
    );
    this.added.emit();
  }
}
