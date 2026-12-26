import { Component, computed, input, output } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Icon } from '@marketplace/design-system/icon';
import { typeOf } from '@marketplace/toolkit/files';
import {
  ChosenFile,
  FileChoice,
  FileSizePipe,
} from '@marketplace/fields/shared';
import { FileValue, MODEL_FORMATS, readFile, wantsModels } from '../file';
import { ModelUsePipe } from '../model-use-pipe';

/** File in the sell form. */
@Component({
  selector: 'field-file-form-input',
  imports: [ChosenFile, FileChoice, FileSizePipe, Icon, ModelUsePipe, TextPipe],
  templateUrl: './file-form-input.html',
  styles: `
    :host {
      display: grid;
      grid-template-columns: minmax(0, 1fr);
      gap: calc(var(--space) * 3);
    }
  `,
})
export class FileFormInput {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<FileValue | undefined, unknown>(undefined, {
    transform: readFile,
  });
  readonly valueChange = output<FileValue | undefined>();

  protected choose(file: File): void {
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
