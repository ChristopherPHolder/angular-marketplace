import {
  Component,
  DestroyRef,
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
import {
  FileProblem,
  IMAGE_RULES,
  Picture,
  checkFile,
} from '@marketplace/core/media/util';
import { Alert } from '@marketplace/design-system/alert';
import { Avatar } from '@marketplace/design-system/avatar';
import { Button } from '@marketplace/design-system/button';
import { PictureCut } from '../picture-cut/picture-cut';

/**
 * A face for the profile. People choose a picture, then the square of it that
 * others see. Only that square leaves their device.
 */
@Component({
  selector: 'account-profile-picture',
  imports: [Alert, Avatar, Button, PictureCut, TextPipe],
  providers: [Uploads],
  templateUrl: './profile-picture.html',
  styleUrl: './profile-picture.scss',
})
export class ProfilePicture {
  private readonly uploads = inject(Uploads);

  readonly name = input.required<string>();
  readonly picture = input<Picture>();

  readonly changed = output<Picture>();
  readonly removed = output<void>();

  protected readonly accept = IMAGE_RULES.types.join(',');
  protected readonly problem = signal<FileProblem | undefined>(undefined);
  /** The address of the chosen file, while somebody chooses the part to keep. */
  protected readonly chosen = signal<string | undefined>(undefined);
  protected readonly isBusy = this.uploads.isBusy;
  protected readonly hasFailed = computed(
    () => this.uploads.all().at(-1)?.state() === 'failed',
  );

  constructor() {
    effect(() => {
      const arrived = this.uploads.pictures().at(-1);
      if (arrived) untracked(() => this.changed.emit(arrived));
    });
    inject(DestroyRef).onDestroy(() => this.close());
  }

  protected choose(field: HTMLInputElement): void {
    const file = field.files?.[0];
    // The same file can be chosen again.
    field.value = '';
    if (!file) return;
    this.close();
    this.problem.set(checkFile(file));
    if (!this.problem()) this.chosen.set(URL.createObjectURL(file));
  }

  protected send(part: Blob): void {
    this.close();
    this.uploads.add([new File([part], 'face.jpg', { type: part.type })]);
  }

  protected retry(): void {
    const failed = this.uploads.all().at(-1);
    if (failed) this.uploads.retry(failed);
  }

  protected close(): void {
    const address = this.chosen();
    if (address) URL.revokeObjectURL(address);
    this.chosen.set(undefined);
  }
}
