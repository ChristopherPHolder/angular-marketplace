import {
  Component,
  computed,
  effect,
  inject,
  output,
  signal,
  untracked,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MediaChoice, Uploads } from '@marketplace/core/media/data-access';
import { PictureUploads } from '@marketplace/core/media/ui';
import { Permissions } from '@marketplace/core/permissions/util';
import { Button } from '@marketplace/design-system/button';
import { Dialog } from '@marketplace/design-system/dialog';
import { MediaAsset } from '@marketplace/entities/media-asset/model';
import { IncomingFiles } from '@marketplace/content/media/data-access';
import { FileSearch } from '../file-search/file-search';

/**
 * Chooses pictures for whoever asked `MediaChoice`. One picture is taken at
 * once, several are collected first. New ones can be added on the way.
 */
@Component({
  selector: 'content-media-picker-dialog',
  imports: [Button, Dialog, FileSearch, PictureUploads, TextPipe],
  providers: [IncomingFiles, Uploads],
  template: `
    <ds-dialog
      [open]="true"
      size="large"
      [heading]="(isMany() ? 'Choose pictures' : 'Choose a picture') | text"
      [closeLabel]="'Close' | text"
      (openChange)="!$event && closed.emit()"
    >
      @if (canAdd()) {
        <core-picture-uploads
          [most]="isMany() ? 12 : 1"
          [uploads]="incoming.uploads.all()"
          (added)="incoming.add($event)"
          (removed)="incoming.uploads.remove($event)"
          (retried)="incoming.uploads.retry($event)"
        >
          {{ 'Add a new one from your computer' | text }}
        </core-picture-uploads>
      }
      <content-file-search
        onlyPictures
        [startWith]="wish().search"
        [chosen]="chosen()"
        (picked)="pick($event)"
      />
      @if (isMany()) {
        <button
          slot="actions"
          type="button"
          dsButton
          [disabled]="!chosen().length"
          (click)="take(chosen())"
        >
          {{ 'Use these ({count})' | text: { count: chosen().length } }}
        </button>
      }
    </ds-dialog>
  `,
  styles: `
    core-picture-uploads {
      display: block;
      margin-block-end: calc(var(--space) * 4);
    }
  `,
})
export class MediaPickerDialog {
  readonly closed = output<void>();

  private readonly choice = inject(MediaChoice);
  private readonly permissions = inject(Permissions);
  protected readonly incoming = inject(IncomingFiles);
  protected readonly wish = this.choice.wish;
  protected readonly isMany = computed(() => Boolean(this.wish().many));
  protected readonly canAdd = computed(() =>
    this.permissions.can('content.media.manage'),
  );
  protected readonly chosen = signal<readonly MediaAsset[]>([]);

  constructor() {
    // Whoever adds a picture here wants to use it.
    effect(() => {
      const newest = this.incoming.files().at(-1);
      if (newest) untracked(() => this.pick(newest));
    });
  }

  protected pick(file: MediaAsset): void {
    if (!this.isMany()) return this.take([file]);
    this.chosen.update((all) =>
      all.some(({ id }) => id === file.id)
        ? all.filter(({ id }) => id !== file.id)
        : [...all, file],
    );
  }

  protected take(files: readonly MediaAsset[]): void {
    this.choice.answer(files.flatMap(({ picture }) => picture ?? []));
    this.closed.emit();
  }
}
