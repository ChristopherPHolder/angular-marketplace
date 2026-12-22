import {
  Component,
  computed,
  inject,
  input,
  output,
  signal,
} from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { Badge } from '@marketplace/design-system/badge';
import { Button } from '@marketplace/design-system/button';
import { FilePicker } from '@marketplace/design-system/file-picker';
import { FileSizePipe } from '../file-size-pipe';
import { ModelFile, readModelFile } from '../model-file';
import { ModelFormatPipe } from '../model-format-pipe';

/** Model file in the sell form. */
@Component({
  selector: 'field-model-file-form-input',
  imports: [Badge, Button, FilePicker, FileSizePipe, ModelFormatPipe, TextPipe],
  templateUrl: './model-file-form-input.html',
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
  `,
})
export class ModelFileFormInput {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<ModelFile | undefined, unknown>(undefined, {
    transform: readModelFile,
  });
  readonly valueChange = output<ModelFile | undefined>();

  private readonly texts = inject(Texts);

  protected readonly maxSize = 100 * 1_000_000;
  protected readonly language = computed(() => this.texts.language());
  protected readonly problem = signal('');
  protected readonly removeLabel = (file: File) =>
    this.texts.text('Remove {name}', { name: file.name });

  protected choose(file: File | undefined): void {
    this.problem.set('');
    if (file)
      this.valueChange.emit({
        name: file.name,
        url: '',
        size: file.size,
        file,
      });
  }
}
