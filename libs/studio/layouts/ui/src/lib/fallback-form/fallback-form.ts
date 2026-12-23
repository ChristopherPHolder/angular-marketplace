import { Component, computed, input, output, signal } from '@angular/core';
import { WidgetPlacement } from '@marketplace/core/configuration/util';
import { labelOf } from '@marketplace/core/layout/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Button } from '@marketplace/design-system/button';
import {
  PlacementForm,
  WidgetChoice,
} from '@marketplace/studio/widget-library/ui';
import { ArrangementParts } from '../arrangement-parts';
import { settingsOf } from '../widget-settings';

/** What takes the place of a widget that is missing, switched off or broken. */
@Component({
  selector: 'studio-fallback-form',
  imports: [Button, PlacementForm, TextPipe, WidgetChoice],
  templateUrl: './fallback-form.html',
  styleUrl: './fallback-form.scss',
})
export class FallbackForm {
  readonly fallback = input<WidgetPlacement>();
  readonly parts = input.required<ArrangementParts>();
  readonly changed = output<WidgetPlacement | undefined>();

  protected readonly isChoosing = signal(false);
  protected readonly settings = settingsOf(
    () => this.fallback()?.widget,
    this.parts,
  );
  protected readonly block = computed(() =>
    this.parts()
      .widgets()
      .find(({ name }) => name === this.fallback()?.widget),
  );
  protected readonly label = computed(() => {
    const fallback = this.fallback();
    return this.block()?.label ?? (fallback ? labelOf(fallback) : '');
  });

  protected choose(widget: string): void {
    this.isChoosing.set(false);
    this.changed.emit({ widget });
  }
}
