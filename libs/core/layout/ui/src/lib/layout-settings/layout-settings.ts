import { Component, computed, input, model } from '@angular/core';
import { Options } from '@marketplace/core/configuration/util';
import { ListField, OptionsDeclaration } from '@marketplace/core/layout/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Button } from '@marketplace/design-system/button';
import { FormField } from '@marketplace/design-system/form-field';
import { Input } from '@marketplace/design-system/input';
import { Select } from '@marketplace/design-system/select';
import { Slider } from '@marketplace/design-system/slider';
import { Switch } from '@marketplace/design-system/switch';
import { Textarea } from '@marketplace/design-system/textarea';

/**
 * The studio's form for any layout, drawn from what it declares:
 * `<core-layout-settings [declaration]="COLUMNS_OPTIONS" [(options)]="options" />`.
 *
 * A change applies at once, there is nothing to send. That is why it isn't a
 * `core-schema-form`.
 */
@Component({
  selector: 'core-layout-settings',
  imports: [
    Button,
    FormField,
    Input,
    Select,
    Slider,
    Switch,
    Textarea,
    TextPipe,
  ],
  templateUrl: './layout-settings.html',
  styleUrl: './layout-settings.scss',
})
export class LayoutSettings {
  readonly declaration = input.required<OptionsDeclaration>();
  /** Only what the market chose itself. The rest keeps following the layout. */
  readonly options = model<Options>({});

  protected readonly fields = computed(() => {
    const { fields, read } = this.declaration();
    const values: Options = { ...read(this.options()) };
    return Object.entries(fields).map(([name, field]) => ({
      name,
      field,
      value: values[name],
    }));
  });

  protected change(name: string, value: unknown): void {
    const cleaned = this.declaration().fields[name].read(value);
    this.options.set({ ...this.options(), [name]: cleaned });
  }

  // The kind of field decides what its value is; TypeScript can't follow that.
  protected readonly asText = (value: unknown) => value as string;
  protected readonly asNumber = (value: unknown) => value as number;
  protected readonly asFlag = (value: unknown) => value as boolean;
  protected readonly asTexts = (value: unknown) => value as readonly string[];
  protected readonly asList = (value: unknown) => value as readonly Options[];

  protected replace(
    name: string,
    value: unknown,
    index: number,
    item: Options,
  ): void {
    this.change(name, this.asList(value).with(index, item));
  }

  protected add(name: string, value: unknown, field: ListField): void {
    const items = this.asList(value);
    this.change(name, [...items, field.next(items)]);
  }

  /** They belong to widgets by their order, so only the last can go. */
  protected removeLast(name: string, value: unknown): void {
    this.change(name, this.asList(value).slice(0, -1));
  }
}
