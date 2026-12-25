import { Component, input, output } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { FormField } from '@marketplace/design-system/form-field';
import { Input } from '@marketplace/design-system/input';
import { Video } from '@marketplace/design-system/video';
import { ChosenFile, FileChoice, previewOf } from '@marketplace/fields/shared';
import { VideoValue, readVideo } from '../video';

/** Video in the sell form. */
@Component({
  selector: 'field-video-form-input',
  imports: [ChosenFile, FileChoice, FormField, Input, TextPipe, Video],
  templateUrl: './video-form-input.html',
  styles: `
    :host {
      display: grid;
      grid-template-columns: minmax(0, 1fr);
      gap: calc(var(--space) * 3);
    }

    ds-video {
      flex: 1 1 14em;
      max-inline-size: 24em;
    }
  `,
})
export class VideoFormInput {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<VideoValue | undefined, unknown>(undefined, {
    transform: readVideo,
  });
  readonly valueChange = output<VideoValue | undefined>();

  protected readonly maxSize = 200 * 1_000_000;

  protected choose(file: File): void {
    this.valueChange.emit({
      url: '',
      title: this.value()?.title ?? '',
      file,
    });
  }

  protected readonly preview = previewOf(() => this.value()?.file);
}
