import {
  DestroyRef,
  Service,
  WritableSignal,
  computed,
  inject,
  signal,
} from '@angular/core';
import { ApiClient } from '@marketplace/core/api/util';
import {
  Picture,
  Upload,
  UploadRequest,
  UploadState,
  UploadTicket,
} from '@marketplace/core/media/util';
import { FileSender } from './file-sender';

/** More at once doesn't get them there sooner. */
const AT_ONCE = 3;

interface RunningUpload extends Upload {
  readonly file: File;
  readonly state: WritableSignal<UploadState>;
  readonly progress: WritableSignal<number>;
  readonly picture: WritableSignal<Picture | undefined>;
  readonly abort: AbortController;
}

/**
 * Files on their way, a few at a time. Put it in the `providers` of the page
 * or widget that uploads: what isn't done stops when that is gone.
 */
@Service({ autoProvided: false })
export class Uploads {
  private readonly api = inject(ApiClient);
  private readonly sender = inject(FileSender);
  private readonly running = signal<readonly RunningUpload[]>([]);

  /** In the order they were added. */
  readonly all = this.running.asReadonly() as () => readonly Upload[];
  readonly pictures = computed(() =>
    this.running().flatMap(({ picture }) => picture() ?? []),
  );
  readonly isBusy = computed(() =>
    this.running().some(({ state }) =>
      ['waiting', 'sending'].includes(state()),
    ),
  );

  constructor() {
    inject(DestroyRef).onDestroy(() =>
      this.running().forEach(({ abort }) => abort.abort()),
    );
  }

  add(files: Iterable<File>): void {
    const added = Array.from(files, createUpload);
    this.running.update((all) => [...all, ...added]);
    this.next();
  }

  /** After a failure, from the start. */
  retry(upload: Upload): void {
    const index = this.running().findIndex((one) => one === upload);
    const failed = this.running()[index];
    if (failed?.state() !== 'failed') return;
    this.running.update((all) => all.with(index, createUpload(failed.file)));
    this.next();
  }

  remove(upload: Upload): void {
    this.running()
      .find((one) => one === upload)
      ?.abort.abort();
    this.running.update((all) => all.filter((one) => one !== upload));
    this.next();
  }

  private next(): void {
    const all = this.running();
    const sending = all.filter(({ state }) => state() === 'sending').length;
    all
      .filter(({ state }) => state() === 'waiting')
      .slice(0, Math.max(0, AT_ONCE - sending))
      .forEach((upload) => void this.send(upload));
  }

  private async send(upload: RunningUpload): Promise<void> {
    const { file, abort, state, progress, picture } = upload;
    state.set('sending');
    try {
      const { name, type, size } = file;
      const request: UploadRequest = { name, type, size };
      const { id, url } = await this.api.post<UploadTicket>(
        'media/uploads',
        request,
      );
      abort.signal.throwIfAborted();
      await this.sender.send(url, file, {
        onProgress: (share) => progress.set(share),
        signal: abort.signal,
      });
      picture.set(await this.api.post<Picture>(`media/uploads/${id}/finish`));
      progress.set(1);
      state.set('done');
    } catch {
      // Whoever shows the uploads offers to try again.
      state.set('failed');
    }
    if (!abort.signal.aborted) this.next();
  }
}

function createUpload(file: File): RunningUpload {
  return {
    name: file.name,
    file,
    state: signal<UploadState>('waiting'),
    progress: signal(0),
    picture: signal<Picture | undefined>(undefined),
    abort: new AbortController(),
  };
}
