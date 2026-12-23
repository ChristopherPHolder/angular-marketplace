import {
  Component,
  computed,
  input,
  linkedSignal,
  output,
} from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import {
  MEDIA_ASSET_KIND_OPTIONS,
  MediaAsset,
} from '@marketplace/entities/media-asset/model';

/** The few things about one file that change often, without its whole form. */
@Component({
  selector: 'entity-media-asset-quick-edit',
  imports: [NumberPipe, TextPipe],
  templateUrl: './media-asset-quick-edit.html',
  styleUrl: './media-asset-quick-edit.scss',
})
export class MediaAssetQuickEdit {
  readonly mediaAsset = input.required<MediaAsset>();
  /** Only what was changed. */
  readonly saved = output<Partial<MediaAsset>>();

  private readonly start = computed(() => ({
    name: this.mediaAsset().name ?? '',
    kind: this.mediaAsset().kind ?? '',
    alt: this.mediaAsset().alt ?? '',
    credit: this.mediaAsset().credit ?? '',
    folder: this.mediaAsset().folder ?? '',
    bytes: this.mediaAsset().bytes ?? null,
    clipStart: this.mediaAsset().clipStart ?? null,
    clipEnd: this.mediaAsset().clipEnd ?? null,
  }));
  protected readonly draft = linkedSignal<Record<string, unknown>>(() => ({
    ...this.start(),
  }));
  protected readonly changed = computed(() => {
    const start: Record<string, unknown> = this.start();
    return Object.keys(start).filter((key) => this.draft()[key] !== start[key]);
  });
  protected readonly MEDIA_ASSET_KIND_OPTIONS = MEDIA_ASSET_KIND_OPTIONS;

  protected set(field: string, value: unknown): void {
    this.draft.update((draft) => ({ ...draft, [field]: value }));
  }

  protected reset(): void {
    this.draft.set({ ...this.start() });
  }

  protected save(event: Event): void {
    event.preventDefault();
    const draft = this.draft();
    const all = {
      name: String(draft['name']),
      kind: draft['kind'] as MediaAsset['kind'],
      alt: String(draft['alt']),
      credit: String(draft['credit']),
      folder: String(draft['folder']),
      bytes: Number(draft['bytes']),
      clipStart: Number(draft['clipStart']),
      clipEnd: Number(draft['clipEnd']),
    };
    const changed = this.changed();
    this.saved.emit(
      Object.fromEntries(
        Object.entries(all).filter(([key]) => changed.includes(key)),
      ),
    );
  }
}
