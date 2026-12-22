import {
  Component,
  computed,
  inject,
  input,
  linkedSignal,
  output,
} from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { Options } from '@marketplace/core/configuration/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { FormField } from '@marketplace/design-system/form-field';
import { Select, SelectOption } from '@marketplace/design-system/select';
import { Switch } from '@marketplace/design-system/switch';
import { TagInput } from '@marketplace/design-system/tag-input';
import { SCALES, hasColours, scaleOf } from '../grade';

/** Grade in the studio, where a market sets up its catalog. */
@Component({
  selector: 'field-grade-settings',
  imports: [FormField, Select, Switch, TagInput, TextPipe],
  templateUrl: './grade-settings.html',
  styles: `
    :host {
      display: grid;
      gap: calc(var(--space) * 4);
    }
  `,
})
export class GradeSettings {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<Partial<AttributeDefinition>, unknown>(
    {},
    { transform: readDraft },
  );
  readonly valueChange = output<AttributeDefinition>();

  private readonly texts = inject(Texts);

  /** The attribute with what was changed here. `value` can hold a version that isn't saved yet. */
  protected readonly settings = linkedSignal<AttributeDefinition>(() => ({
    ...this.attribute(),
    ...this.value(),
  }));

  protected readonly isColoured = computed(() =>
    hasColours(this.settings().settings),
  );
  protected readonly scales = computed<readonly SelectOption[]>(() =>
    Object.keys(SCALES).map((name) => ({
      value: name,
      label: this.texts.text(name),
    })),
  );
  protected readonly current = computed(() => {
    const scale = scaleOf(this.settings()).join();
    return (
      Object.keys(SCALES).find((name) => SCALES[name].join() === scale) ?? ''
    );
  });

  protected use(scale: string): void {
    this.change({ options: SCALES[scale] });
  }

  protected change(changes: Partial<AttributeDefinition>): void {
    this.settings.update((settings) => ({ ...settings, ...changes }));
    this.valueChange.emit(this.settings());
  }

  /** For what only this type of field knows. */
  protected setOwn(changes: Options): void {
    this.change({ settings: { ...this.settings().settings, ...changes } });
  }
}

/** Anything but an attribute isn't a version of the settings. */
function readDraft(value: unknown): Partial<AttributeDefinition> {
  const isAttribute =
    typeof value === 'object' &&
    value !== null &&
    'name' in value &&
    'label' in value &&
    'type' in value;
  return isAttribute ? (value as Partial<AttributeDefinition>) : {};
}
