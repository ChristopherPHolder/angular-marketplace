import { Component, input, output, signal } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { FileProblem, Upload, checkFile } from '@marketplace/core/media/util';
import { Alert } from '@marketplace/design-system/alert';
import { Button } from '@marketplace/design-system/button';
import { FilePicker } from '@marketplace/design-system/file-picker';
import { Icon } from '@marketplace/design-system/icon';
import { Image } from '@marketplace/design-system/image';
import { Progress } from '@marketplace/design-system/progress';

/**
 * Where people add photos, and see them arrive. The page has the `Uploads`:
 *
 * ```html
 * <core-picture-uploads [uploads]="uploads.all()" (added)="uploads.add($event)"
 *   (removed)="uploads.remove($event)" (retried)="uploads.retry($event)">
 *   {{ 'Add photos of the damage' | text }}
 * </core-picture-uploads>
 * ```
 */
@Component({
  selector: 'core-picture-uploads',
  imports: [Alert, Button, FilePicker, Icon, Image, Progress, TextPipe],
  templateUrl: './picture-uploads.html',
  styleUrl: './picture-uploads.scss',
})
export class PictureUploads {
  readonly uploads = input.required<readonly Upload[]>();
  readonly most = input(12);

  /** Only pictures we can use. */
  readonly added = output<readonly File[]>();
  readonly removed = output<Upload>();
  readonly retried = output<Upload>();

  protected readonly problems = signal<readonly FileProblem[]>([]);
  /** The field stays empty: what was chosen shows up below, on its way. */
  protected readonly chosen = signal<readonly File[]>([]);

  protected readonly nameOf = (file: File): string => file.name;

  protected take(files: readonly File[]): void {
    this.chosen.set([]);
    const room = this.most() - this.uploads().length;
    const checked = files.map((file) => ({ file, problem: checkFile(file) }));
    const good = checked.flatMap(({ file, problem }) => (problem ? [] : file));
    this.problems.set([
      ...checked.flatMap(({ problem }) => problem ?? []),
      ...(good.length > room
        ? [
            {
              text: 'You can add up to {count}',
              values: { count: this.most() },
            },
          ]
        : []),
    ]);
    const added = good.slice(0, Math.max(0, room));
    if (added.length) this.added.emit(added);
  }
}
