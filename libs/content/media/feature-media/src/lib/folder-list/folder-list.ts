import { Component, computed, input, output } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Icon } from '@marketplace/design-system/icon';
import { MediaFolder } from '@marketplace/content/media/data-access';

/** The folders beside the files, or above them where there is no room. */
@Component({
  selector: 'content-folder-list',
  imports: [Icon, TextPipe],
  template: `
    <nav [attr.aria-label]="'Folders' | text">
      <button
        type="button"
        [attr.aria-current]="current() ? null : 'true'"
        (click)="opened.emit('')"
      >
        <ds-icon name="grid" /> {{ 'All files' | text }}
        <small>{{ total() }}</small>
      </button>
      @for (folder of folders(); track folder.name) {
        <button
          type="button"
          [attr.aria-current]="folder.name === current() ? 'true' : null"
          (click)="opened.emit(folder.name)"
        >
          <ds-icon name="file" /> {{ folder.name }}
          <small>{{ folder.count }}</small>
        </button>
      }
    </nav>
  `,
  styleUrl: './folder-list.scss',
})
export class FolderList {
  readonly folders = input.required<readonly MediaFolder[]>();
  readonly current = input('');
  /** Its name, or nothing for all of them. */
  readonly opened = output<string>();

  protected readonly total = computed(() =>
    this.folders().reduce((sum, { count }) => sum + count, 0),
  );
}
