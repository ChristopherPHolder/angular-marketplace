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
import { Button } from '@marketplace/design-system/button';
import { FilePicker } from '@marketplace/design-system/file-picker';
import { Icon } from '@marketplace/design-system/icon';
import { typeOf } from '@marketplace/toolkit/files';
import { FileValue, MODEL_FORMATS, readFile, wantsModels } from '../file';
import { FileSizePipe } from '../file-size-pipe';
import { ModelUsePipe } from '../model-use-pipe';

/** File in the sell form. */
@Component({
  selector: 'field-file-form-input',
  imports: [Button, FilePicker, FileSizePipe, Icon, ModelUsePipe, TextPipe],
  templateUrl: './file-form-input.html',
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
export class FileFormInput {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<FileValue | undefined, unknown>(undefined, {
    transform: readFile,
  });
  readonly valueChange = output<FileValue | undefined>();

  private readonly texts = inject(Texts);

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
        type: typeOf(file),
        file,
      });
  }

  protected readonly isModels = computed(() =>
    wantsModels(this.attribute().settings),
  );
  /** Models are large. */
  protected readonly maxSize = computed(
    () => (this.isModels() ? 100 : 20) * 1_000_000,
  );
  protected readonly accept = computed(() =>
    this.isModels()
      ? Object.keys(MODEL_FORMATS)
          .map((format) => `.${format}`)
          .join()
      : '.pdf,.doc,.docx,.xlsx,.txt,.csv,.zip',
  );
}
