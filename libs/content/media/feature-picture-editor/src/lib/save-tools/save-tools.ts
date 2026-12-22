import {
  Component,
  computed,
  inject,
  input,
  linkedSignal,
  output,
  signal,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { Button } from '@marketplace/design-system/button';
import { FormField } from '@marketplace/design-system/form-field';
import { Input } from '@marketplace/design-system/input';
import { Select } from '@marketplace/design-system/select';
import { Slider } from '@marketplace/design-system/slider';
import { Textarea } from '@marketplace/design-system/textarea';
import {
  PICTURE_FORMATS,
  PictureFormat,
  cutSize,
  savedSize,
} from '@marketplace/content/media/util';
import { MediaAsset } from '@marketplace/entities/media-asset/model';
import { Size } from '@marketplace/toolkit/geometry';
import { PictureEditing } from '../picture-editing';

/** How a picture is saved. */
export interface SaveOrder {
  /** Beside the other one, instead of in its place. */
  readonly isCopy: boolean;
  readonly name: string;
  readonly alt: string;
  readonly type: PictureFormat;
  readonly quality: number;
  readonly size: Size;
}

const LONGEST = [2400, 1600, 1200, 800, 400];

/** The last step: what the file is called, and how large it gets. */
@Component({
  selector: 'content-save-tools',
  imports: [Button, FormField, Input, Select, Slider, TextPipe, Textarea],
  template: `
    <ds-form-field
      [label]="'Description' | text"
      [help]="'For people who can’t see it, and for search engines.' | text"
    >
      <textarea dsTextarea rows="2" maxlength="300" [(value)]="alt"></textarea>
    </ds-form-field>
    @if (editing.hasNewPixels()) {
      <ds-form-field [label]="'File name' | text">
        <input dsInput maxlength="120" [(value)]="name" />
      </ds-form-field>
      <ds-form-field [label]="'Kind of file' | text">
        <select dsSelect [options]="formats()" [(value)]="type"></select>
      </ds-form-field>
      @if (sizes().length > 1) {
        <ds-form-field [label]="'Size' | text">
          <select dsSelect [options]="sizes()" [(value)]="longest"></select>
        </ds-form-field>
      }
      @if (type() !== 'image/png') {
        <ds-form-field
          [label]="'Quality' | text"
          [help]="'Less makes the file smaller.' | text"
        >
          <ds-slider
            showValue
            [min]="30"
            [max]="100"
            [step]="5"
            [(value)]="quality"
          />
        </ds-form-field>
      }
    }
    <div class="row">
      <button
        type="button"
        dsButton
        [disabled]="!canSave()"
        [loading]="busy()"
        (click)="send(false)"
      >
        {{ 'Save' | text }}
      </button>
      @if (editing.hasNewPixels()) {
        <button
          type="button"
          dsButton
          variant="secondary"
          [disabled]="busy()"
          (click)="send(true)"
        >
          {{ 'Save as a copy' | text }}
        </button>
      }
    </div>
    @if (editing.hasNewPixels()) {
      <p>
        {{
          'Saving changes the picture everywhere it is shown. The first one is kept.'
            | text
        }}
      </p>
    }
  `,
  styleUrl: '../tools.scss',
})
export class SaveTools {
  readonly asset = input.required<MediaAsset>();
  readonly busy = input(false);
  readonly saved = output<SaveOrder>();

  protected readonly editing = inject(PictureEditing);
  private readonly texts = inject(Texts);

  protected readonly name = linkedSignal(() =>
    this.asset().name.replace(/\.[a-z][a-z\d]{1,4}$/i, ''),
  );
  protected readonly alt = linkedSignal(() => this.asset().alt ?? '');
  protected readonly type = signal<string>('image/webp');
  protected readonly quality = signal(85);
  protected readonly longest = signal('all');

  protected readonly formats = computed(() =>
    Object.entries(PICTURE_FORMATS).map(([value, { label }]) => ({
      value,
      label: this.texts.text(label),
    })),
  );
  private readonly cut = computed(() => {
    const picture = this.editing.picture() ?? { width: 1, height: 1 };
    return cutSize(this.editing.edit(), picture);
  });
  /** Only what is smaller than the picture is: larger never looks better. */
  protected readonly sizes = computed(() => {
    const cut = this.cut();
    return [
      { value: 'all', size: cut },
      ...LONGEST.filter((one) => one < Math.max(cut.width, cut.height)).map(
        (one) => ({ value: String(one), size: savedSize(cut, one) }),
      ),
    ].map(({ value, size: { width, height } }) => ({
      value,
      label: this.texts.text('{width} by {height} pixels', { width, height }),
    }));
  });
  protected readonly canSave = computed(
    () =>
      !this.busy() &&
      (this.editing.isChanged() || this.alt() !== (this.asset().alt ?? '')),
  );

  protected send(isCopy: boolean): void {
    const type = this.type() as PictureFormat;
    const { ending } = PICTURE_FORMATS[type];
    this.saved.emit({
      isCopy,
      name: `${this.name().trim() || this.texts.text('Picture')}.${ending}`,
      alt: this.alt().trim(),
      type,
      quality: this.quality() / 100,
      size: savedSize(this.cut(), Number(this.longest()) || undefined),
    });
  }
}
