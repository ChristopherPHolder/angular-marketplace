import {
  Component,
  computed,
  effect,
  input,
  output,
  signal,
} from '@angular/core';
import { Icon } from '@marketplace/design-system/icon';
import { formatFileSize, kindOf } from '@marketplace/toolkit/files';

/** A chosen file, with a small preview when it is a picture. */
@Component({
  selector: 'ds-picked-file',
  imports: [Icon],
  templateUrl: './picked-file.html',
  styleUrl: './picked-file.scss',
})
export class PickedFile {
  readonly file = input.required<File>();
  readonly language = input.required<string>();
  readonly removeLabel = input.required<string>();
  readonly disabled = input(false);

  readonly removed = output<void>();

  protected readonly size = computed(() =>
    formatFileSize(this.file().size, this.language()),
  );
  protected readonly icon = computed(() => {
    const kind = kindOf(this.file());
    return kind === 'image' || kind === 'video' ? kind : 'file';
  });
  protected readonly preview = signal<string | null>(null);

  constructor() {
    effect((onCleanup) => {
      const file = this.file();
      this.preview.set(null);
      const canPreview = typeof URL.createObjectURL === 'function';
      if (kindOf(file) !== 'image' || !canPreview) return;
      const url = URL.createObjectURL(file);
      this.preview.set(url);
      onCleanup(() => URL.revokeObjectURL(url));
    });
  }
}
