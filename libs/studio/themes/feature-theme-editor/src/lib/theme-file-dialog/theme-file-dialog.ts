import {
  Component,
  computed,
  inject,
  input,
  model,
  output,
  signal,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { FileSaver } from '@marketplace/core/reporting/data-access';
import { Theme } from '@marketplace/core/theming/util';
import { Button } from '@marketplace/design-system/button';
import { Dialog } from '@marketplace/design-system/dialog';
import { FilePicker } from '@marketplace/design-system/file-picker';
import { FormField } from '@marketplace/design-system/form-field';
import { Textarea } from '@marketplace/design-system/textarea';
import {
  readThemeFile,
  toThemeFile,
} from '@marketplace/studio/themes/data-access';

/** Takes a theme along as a file, and brings one in from a design tool or a stylesheet. */
@Component({
  selector: 'studio-theme-file-dialog',
  imports: [Button, Dialog, FilePicker, FormField, TextPipe, Textarea],
  templateUrl: './theme-file-dialog.html',
  styleUrl: './theme-file-dialog.scss',
})
export class ThemeFileDialog {
  readonly theme = input.required<Theme>();
  readonly locked = input(false);
  readonly open = model(false);
  readonly brought = output<Theme>();

  private readonly files = inject(FileSaver);
  private readonly texts = inject(Texts);
  protected readonly written = signal('');
  protected readonly found = computed(() => readThemeFile(this.written()));
  protected readonly count = computed(
    () => Object.keys(this.found().theme).length,
  );
  protected readonly nameRemove = ({ name }: File) =>
    this.texts.text('Remove {name}', { name });

  protected save(): void {
    this.files.save(
      'theme.tokens.json',
      toThemeFile(this.theme()),
      'application/json',
    );
  }

  protected async read(file: File | undefined): Promise<void> {
    if (file) this.written.set(await file.text());
  }

  protected use(): void {
    this.brought.emit(this.found().theme);
    this.written.set('');
    this.open.set(false);
  }
}
