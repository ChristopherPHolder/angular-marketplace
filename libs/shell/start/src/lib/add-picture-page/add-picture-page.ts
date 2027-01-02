import { Component, inject, input, signal } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Attempt } from '@marketplace/core/errors/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { FileSender } from '@marketplace/core/media/data-access';
import {
  FileProblem,
  IMAGE_RULES,
  checkFile,
} from '@marketplace/core/media/util';
import { Seo } from '@marketplace/core/seo/data-access';
import { Alert } from '@marketplace/design-system/alert';
import { FilePicker } from '@marketplace/design-system/file-picker';
import { Progress } from '@marketplace/design-system/progress';

/**
 * Where somebody gives a picture to their agent, when the agent has no way to
 * hand it over. The address is secret and for this one picture, so nobody has
 * to sign in on the phone that has the photo.
 */
@Component({
  selector: 'mkt-add-picture-page',
  imports: [Alert, ErrorMessage, FilePicker, Progress, TextPipe],
  templateUrl: './add-picture-page.html',
  styleUrl: './add-picture-page.scss',
})
export class AddPicturePage {
  private readonly files = inject(FileSender);

  /** From the address: which upload the agent waits for. */
  readonly upload = input<string>();

  protected readonly types = IMAGE_RULES.types.join();
  protected readonly chosen = signal<readonly File[]>([]);
  protected readonly problem = signal<FileProblem | undefined>(undefined);
  protected readonly progress = signal(0);
  protected readonly hasArrived = signal(false);
  protected readonly sending = new Attempt(
    () =>
      'The picture didn’t arrive. Try it again, or ask your agent for a new link.',
  );

  protected readonly nameOf = ({ name }: File): string => name;

  constructor() {
    inject(Seo).describe({
      title: 'A picture for your agent',
      description: 'Your agent waits for a picture from you.',
      isPrivate: true,
    });
  }

  protected async send([file]: readonly File[]): Promise<void> {
    this.chosen.set([]);
    const upload = this.upload();
    if (!file || !upload) return;
    this.problem.set(checkFile(file));
    if (this.problem()) return;
    this.progress.set(0);
    await this.sending.run(async () => {
      await this.files.send(
        `/api/media/files/${encodeURIComponent(upload)}`,
        file,
        {
          onProgress: (share) => this.progress.set(share),
          signal: new AbortController().signal,
        },
      );
      this.hasArrived.set(true);
    });
  }
}
