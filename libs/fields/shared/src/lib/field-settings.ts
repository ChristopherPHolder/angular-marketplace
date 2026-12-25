import { Directive, input, linkedSignal, output } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { Options } from '@marketplace/core/configuration/util';

/** What the settings of every type do in the studio, where a market sets up its catalog. */
@Directive()
export abstract class FieldSettings {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<Partial<AttributeDefinition>, unknown>(
    {},
    { transform: readDraft },
  );
  readonly valueChange = output<AttributeDefinition>();

  /** The attribute with what was changed here. `value` can hold a version that isn't saved yet. */
  protected readonly settings = linkedSignal<AttributeDefinition>(() => ({
    ...this.attribute(),
    ...this.value(),
  }));

  protected change(changes: Partial<AttributeDefinition>): void {
    this.settings.update((settings) => ({ ...settings, ...changes }));
    this.valueChange.emit(this.settings());
  }

  /** For what only this type of field knows. */
  protected setOwn(changes: Options): void {
    this.change({ settings: { ...this.settings().settings, ...changes } });
  }

  /** Without any, sellers and buyers have no list to choose from. */
  protected choose(options: readonly string[]): void {
    this.change({ options: options.length ? options : undefined });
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
