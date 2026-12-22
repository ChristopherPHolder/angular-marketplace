import {
  Component,
  DestroyRef,
  computed,
  inject,
  input,
  linkedSignal,
  output,
  signal,
  untracked,
} from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { Button } from '@marketplace/design-system/button';
import { FilePicker } from '@marketplace/design-system/file-picker';
import { FormField } from '@marketplace/design-system/form-field';
import { Input } from '@marketplace/design-system/input';
import { AudioValue, readAudio } from '../audio';
import { FileSizePipe } from '../file-size-pipe';

/** Audio in the sell form. */
@Component({
  selector: 'field-audio-form-input',
  imports: [Button, FilePicker, FileSizePipe, FormField, Input, TextPipe],
  templateUrl: './audio-form-input.html',
  styles: `
    :host {
      display: grid;
      grid-template-columns: minmax(0, 1fr);
      gap: calc(var(--space) * 3);
    }
    .chosen {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: calc(var(--space) * 2);
      overflow-wrap: anywhere;
    }
    p {
      margin: 0;
      color: var(--color-danger);
    }

    audio {
      flex: 1 1 14em;
      min-inline-size: 0;
    }
  `,
})
export class AudioFormInput {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<AudioValue | undefined, unknown>(undefined, {
    transform: readAudio,
  });
  readonly valueChange = output<AudioValue | undefined>();

  private readonly texts = inject(Texts);

  protected readonly maxSize = 50 * 1_000_000;
  protected readonly language = computed(() => this.texts.language());
  protected readonly problem = signal('');
  protected readonly removeLabel = (file: File) =>
    this.texts.text('Remove {name}', { name: file.name });

  protected choose(file: File | undefined): void {
    this.problem.set('');
    if (file)
      this.valueChange.emit({
        url: '',
        // "02 Night train.mp3" is a good start for a title.
        title: file.name.replace(/\.[^.]+$/, '').replace(/^\d+[\s._-]+/, ''),
        file,
      });
  }

  /** The one that was saved, or the one on this device until then. */
  protected readonly preview = linkedSignal<File | undefined, string>({
    source: () => this.value()?.file,
    computation: (file, previous) => {
      if (previous?.value) URL.revokeObjectURL(previous.value);
      return file ? URL.createObjectURL(file) : '';
    },
  });

  constructor() {
    inject(DestroyRef).onDestroy(() => {
      const url = untracked(this.preview);
      if (url) URL.revokeObjectURL(url);
    });
  }
}
