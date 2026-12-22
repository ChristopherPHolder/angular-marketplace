import {
  Component,
  ElementRef,
  input,
  model,
  output,
  signal,
  viewChild,
} from '@angular/core';
import { FormValueControl } from '@angular/forms/signals';
import { Icon, IconName } from '@marketplace/design-system/icon';
import { isAccepted } from '@marketplace/toolkit/files';
import { PickedFile } from '../picked-file/picked-file';

export interface RejectedFile {
  readonly file: File;
  readonly reason: 'type' | 'size' | 'count';
}

/**
 * Files to choose, drop or photograph. The content says what to put there, such
 * as "Add photos of every side".
 */
@Component({
  selector: 'ds-file-picker',
  imports: [Icon, PickedFile],
  templateUrl: './file-picker.html',
  styleUrl: './file-picker.scss',
})
export class FilePicker implements FormValueControl<readonly File[]> {
  readonly value = model<readonly File[]>([]);
  readonly disabled = input(false);
  readonly invalid = input(false);
  readonly required = input(false);
  readonly touch = output<void>();

  readonly icon = input<IconName>('upload');
  /** As in `<input accept>`, such as `image/*,.pdf`. */
  readonly accept = input('');
  readonly multiple = input(false);
  /** In bytes. */
  readonly maxSize = input<number>();
  /** Only with `multiple`. */
  readonly maxFiles = input<number>();
  /** Names the button that takes a file out, such as "Remove front.jpg". */
  readonly removeLabel = input.required<(file: File) => string>();
  /** The language file sizes are written in. */
  readonly language = input('en');

  /** Files that were chosen or dropped but not taken, to say why. */
  readonly rejected = output<readonly RejectedFile[]>();

  protected readonly dragging = signal(false);
  private readonly field =
    viewChild.required<ElementRef<HTMLInputElement>>('field');

  focus(options?: FocusOptions): void {
    this.field().nativeElement.focus(options);
  }

  protected choose(field: HTMLInputElement): void {
    this.add([...(field.files ?? [])]);
    // Otherwise choosing a file again after taking it out does nothing.
    field.value = '';
  }

  protected dragOver(event: Event): void {
    event.preventDefault();
    this.dragging.set(!this.disabled());
  }

  protected drop(event: DragEvent): void {
    event.preventDefault();
    this.dragging.set(false);
    if (!this.disabled()) this.add([...(event.dataTransfer?.files ?? [])]);
  }

  protected remove(file: File): void {
    this.value.set(this.value().filter((other) => other !== file));
    this.focus();
  }

  private add(files: readonly File[]): void {
    const taken: File[] = this.multiple() ? [...this.value()] : [];
    const max = this.multiple() ? (this.maxFiles() ?? Infinity) : 1;
    const rejected: RejectedFile[] = [];
    for (const file of files) {
      const reason =
        this.problemWith(file) ?? (taken.length < max ? null : 'count');
      if (reason) rejected.push({ file, reason });
      else taken.push(file);
    }
    if (taken.length) this.value.set(taken);
    if (rejected.length) this.rejected.emit(rejected);
    this.touch.emit();
  }

  private problemWith(file: File): 'type' | 'size' | null {
    if (!isAccepted(file, this.accept())) return 'type';
    return file.size > (this.maxSize() ?? Infinity) ? 'size' : null;
  }
}
