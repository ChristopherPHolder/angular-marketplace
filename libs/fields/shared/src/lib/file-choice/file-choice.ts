import {
  Component,
  computed,
  inject,
  input,
  output,
  signal,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { FilePicker } from '@marketplace/design-system/file-picker';
import { IconName } from '@marketplace/design-system/icon';
import { FileSizePipe } from '../file-size-pipe';

/** Asks for one file, and says what was wrong with it. What to choose goes between its tags. */
@Component({
  selector: 'field-file-choice',
  imports: [FilePicker, FileSizePipe, TextPipe],
  template: `
    <ds-file-picker
      [icon]="icon()"
      [accept]="accept()"
      [maxSize]="maxSize()"
      [language]="language()"
      [required]="required()"
      [removeLabel]="removeLabel"
      (valueChange)="choose($event[0])"
      (rejected)="problem.set($event[0].reason)"
      ><ng-content
    /></ds-file-picker>
    @if (problem(); as reason) {
      <p role="alert">
        {{
          (reason === 'size'
            ? 'This file is larger than {size}'
            : 'This kind of file does not work here'
          ) | text: { size: (maxSize() | fileSize) }
        }}
      </p>
    }
  `,
  styles: `
    :host {
      display: grid;
      grid-template-columns: minmax(0, 1fr);
      gap: calc(var(--space) * 3);
    }
    p {
      margin: 0;
      color: var(--color-danger);
    }
  `,
})
export class FileChoice {
  readonly icon = input.required<IconName>();
  readonly accept = input.required<string>();
  /** In bytes. */
  readonly maxSize = input.required<number>();
  readonly required = input<boolean, boolean | undefined>(false, {
    transform: (required) => required ?? false,
  });
  readonly chosen = output<File>();

  private readonly texts = inject(Texts);
  protected readonly language = computed(() => this.texts.language());
  protected readonly problem = signal('');
  protected readonly removeLabel = (file: File) =>
    this.texts.text('Remove {name}', { name: file.name });

  protected choose(file: File | undefined): void {
    this.problem.set('');
    if (file) this.chosen.emit(file);
  }
}
