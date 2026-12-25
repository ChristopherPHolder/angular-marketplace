import { Component, input, output } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { FormField } from '@marketplace/design-system/form-field';
import { Input } from '@marketplace/design-system/input';
import { ChosenFile, FileChoice, previewOf } from '@marketplace/fields/shared';
import { AudioValue, readAudio } from '../audio';

/** Audio in the sell form. */
@Component({
  selector: 'field-audio-form-input',
  imports: [ChosenFile, FileChoice, FormField, Input, TextPipe],
  templateUrl: './audio-form-input.html',
  styles: `
    :host {
      display: grid;
      grid-template-columns: minmax(0, 1fr);
      gap: calc(var(--space) * 3);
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

  protected readonly maxSize = 50 * 1_000_000;

  protected choose(file: File): void {
    this.valueChange.emit({
      url: '',
      // "02 Night train.mp3" is a good start for a title.
      title: file.name.replace(/\.[^.]+$/, '').replace(/^\d+[\s._-]+/, ''),
      file,
    });
  }

  protected readonly preview = previewOf(() => this.value()?.file);
}
