import { Component, computed, inject } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { FormField } from '@marketplace/design-system/form-field';
import { Select, SelectOption } from '@marketplace/design-system/select';
import { Switch } from '@marketplace/design-system/switch';
import {
  FieldSettings,
  OptionsSetting,
  UsageSettings,
} from '@marketplace/fields/shared';
import { SCALES, hasColours, scaleOf } from '../grade';

/** Grade in the studio, where a market sets up its catalog. */
@Component({
  selector: 'field-grade-settings',
  imports: [FormField, OptionsSetting, Select, Switch, TextPipe, UsageSettings],
  templateUrl: './grade-settings.html',
  styles: `
    :host {
      display: grid;
      gap: calc(var(--space) * 4);
    }
  `,
})
export class GradeSettings extends FieldSettings {
  private readonly texts = inject(Texts);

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
}
