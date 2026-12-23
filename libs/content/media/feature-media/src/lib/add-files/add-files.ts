import { Component, effect, inject, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Uploads } from '@marketplace/core/media/data-access';
import { PictureUploads } from '@marketplace/core/media/ui';
import { FormField } from '@marketplace/design-system/form-field';
import { Input } from '@marketplace/design-system/input';
import { IncomingFiles } from '@marketplace/content/media/data-access';

/** Sends pictures into a folder. Each is there as soon as it arrives. */
@Component({
  selector: 'content-add-files',
  imports: [FormField, Input, PictureUploads, TextPipe],
  providers: [IncomingFiles, Uploads],
  template: `
    <ds-form-field [label]="'Folder' | text">
      <input
        dsInput
        maxlength="60"
        [attr.list]="listId"
        [(value)]="incoming.folder"
      />
    </ds-form-field>
    <datalist [id]="listId">
      @for (name of folders(); track name) {
        <option [value]="name"></option>
      }
    </datalist>
    <core-picture-uploads
      [most]="24"
      [uploads]="incoming.uploads.all()"
      (added)="incoming.add($event)"
      (removed)="incoming.uploads.remove($event)"
      (retried)="incoming.uploads.retry($event)"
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

  protected readonly incoming = inject(IncomingFiles);
  protected readonly listId = 'content-add-files-folders';

  constructor() {
    effect(() =>
      this.incoming.folder.set(this.into() || this.folders()[0] || ''),
    );
  }
}
