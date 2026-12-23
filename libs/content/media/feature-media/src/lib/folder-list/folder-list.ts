import {
  Component,
  ElementRef,
  afterRenderEffect,
  computed,
  input,
  output,
  viewChild,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Icon } from '@marketplace/design-system/icon';
import { FadingEdges } from '@marketplace/design-system/scroll-area';
import { MediaFolder } from '@marketplace/content/media/data-access';

/** The folders beside the files, or above them where there is no room. */
@Component({
  selector: 'content-folder-list',
  imports: [FadingEdges, Icon, TextPipe],
  template: `
    <nav #row dsFadingEdges [attr.aria-label]="'Folders' | text">
      <div>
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
      </div>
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
  private readonly row = viewChild.required<ElementRef<HTMLElement>>('row');

  constructor() {
    afterRenderEffect(() => {
      this.folders();
      this.current();
      this.showCurrent(this.row().nativeElement);
    });
  }

  /** Where the folders are in a row, the open one is never out of sight. */
  private showCurrent(row: HTMLElement): void {
    const button = row.querySelector('[aria-current]');
    if (!button) return;
    const { left, right } = button.getBoundingClientRect();
    const seen = row.getBoundingClientRect();
    if (left >= seen.left && right <= seen.right) return;
    const middle = (left + right - seen.left - seen.right) / 2;
    row.scrollLeft += middle;
  }
}
