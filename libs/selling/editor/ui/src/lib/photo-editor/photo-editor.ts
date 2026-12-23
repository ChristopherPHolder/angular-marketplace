import {
  Component,
  computed,
  input,
  output,
  signal,
  viewChild,
} from '@angular/core';
import { Attempt } from '@marketplace/core/errors/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Picture } from '@marketplace/core/media/util';
import { Alert } from '@marketplace/design-system/alert';
import { Button } from '@marketplace/design-system/button';
import { FormField } from '@marketplace/design-system/form-field';
import { ImageCropper } from '@marketplace/design-system/image-cropper';
import { Input } from '@marketplace/design-system/input';
import {
  SegmentedControl,
  SegmentedOption,
} from '@marketplace/design-system/segmented-control';

/** Free, or one of the shapes the cards of a market have. */
const SHAPES: readonly { readonly value: string; readonly label: string }[] = [
  { value: 'free', label: 'Any shape' },
  { value: '1', label: 'Square photo' },
  { value: '1.3333', label: 'Wide' },
  { value: '0.75', label: 'Tall' },
];

export interface EditedPhoto {
  /** What it shows. */
  readonly alt: string;
  /** What somebody cut out of it, to send as a new photo. */
  readonly part?: Blob;
}

/** Cut one photo to what matters, and say what is on it. */
@Component({
  selector: 'selling-photo-editor',
  imports: [
    Alert,
    Button,
    FormField,
    ImageCropper,
    Input,
    SegmentedControl,
    SegmentedOption,
    TextPipe,
  ],
  templateUrl: './photo-editor.html',
  styles: `
    :host {
      display: grid;
      gap: calc(var(--space) * 4);
    }
    .buttons {
      display: flex;
      flex-wrap: wrap;
      gap: calc(var(--space) * 3);
    }
  `,
})
export class PhotoEditor {
  private readonly cropper = viewChild(ImageCropper);

  readonly picture = input.required<Picture>();
  readonly closed = output<void>();
  readonly saved = output<EditedPhoto>();

  protected readonly shapes = SHAPES;
  protected readonly shape = signal('free');
  protected readonly ratio = computed(() => Number(this.shape()) || undefined);
  protected readonly isCropping = signal(false);
  protected readonly cutting = new Attempt(
    'We couldn’t cut this photo. Take another one, or keep it as it is.',
  );

  protected async save(event: Event, words: string): Promise<void> {
    event.preventDefault();
    const alt = words.trim();
    if (!this.isCropping()) return this.saved.emit({ alt });
    await this.cutting.run(async () => {
      const part = await this.cropper()?.toBlob();
      if (!part) throw new Error('This browser can’t cut this photo');
      this.saved.emit({ alt, part });
    });
  }
}
