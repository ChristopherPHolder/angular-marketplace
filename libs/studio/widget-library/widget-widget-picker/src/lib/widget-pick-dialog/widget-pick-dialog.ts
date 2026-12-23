import {
  Component,
  computed,
  inject,
  output,
  resource,
  signal,
} from '@angular/core';
import { WidgetPlacement } from '@marketplace/core/configuration/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Modules } from '@marketplace/core/modules/util';
import { WidgetChoice } from '@marketplace/core/widgets/data-access';
import { Button } from '@marketplace/design-system/button';
import { Dialog } from '@marketplace/design-system/dialog';
import { Icon } from '@marketplace/design-system/icon';
import { Skeleton } from '@marketplace/design-system/skeleton';
import { BuildingBlocks } from '@marketplace/studio/markets/data-access';
import {
  PlacementForm,
  WidgetChoice as WidgetList,
} from '@marketplace/studio/widget-library/ui';

/**
 * Chooses a widget for whoever asked `WidgetChoice`, and what it shows. Only
 * those that visitors of this market can see.
 */
@Component({
  selector: 'studio-widget-pick-dialog',
  imports: [
    Button,
    Dialog,
    ErrorMessage,
    Icon,
    PlacementForm,
    Skeleton,
    TextPipe,
    WidgetList,
  ],
  template: `
    <ds-dialog
      [open]="true"
      size="large"
      [heading]="chosen()?.label ?? 'Choose a widget' | text"
      [closeLabel]="'Close' | text"
      (openChange)="!$event && closed.emit()"
    >
      @if (blocks.error()) {
        <core-error-message
          message="We couldn’t load the widgets"
          (retry)="blocks.reload()"
        />
      } @else if (!blocks.hasValue()) {
        <ds-skeleton shape="block" height="320px" />
      } @else if (placement(); as placement) {
        <button
          type="button"
          dsButton
          variant="ghost"
          size="small"
          (click)="this.placement.set(undefined)"
        >
          <ds-icon name="arrow-left" /> {{ 'Another widget' | text }}
        </button>
        <studio-placement-form
          [placement]="placement"
          [designs]="chosen()?.designs ?? []"
          [settings]="settings.hasValue() ? settings.value() : null"
          (changed)="this.placement.set($event)"
        />
      } @else {
        <studio-widget-choice
          [widgets]="blocks.value()"
          (chosen)="this.placement.set({ widget: $event })"
        />
      }
      @if (placement(); as placement) {
        <button slot="actions" type="button" dsButton (click)="take(placement)">
          {{ 'Use this widget' | text }}
        </button>
      }
    </ds-dialog>
  `,
  styles: `
    studio-placement-form {
      display: block;
      margin-block-start: calc(var(--space) * 3);
    }
  `,
})
export class WidgetPickDialog {
  readonly closed = output<void>();

  private readonly choice = inject(WidgetChoice);
  private readonly building = inject(BuildingBlocks);
  private readonly modules = inject(Modules);

  protected readonly placement = signal<WidgetPlacement | undefined>(
    this.choice.start(),
  );
  protected readonly blocks = resource({
    loader: async () => {
      const { widgets } = await this.building.all();
      return widgets.filter(
        ({ isForStaff, module }) => !isForStaff && this.modules.isOn(module),
      );
    },
  });
  protected readonly chosen = computed(() =>
    this.blocks.hasValue()
      ? this.blocks
          .value()
          .find(({ name }) => name === this.placement()?.widget)
      : undefined,
  );
  protected readonly settings = resource({
    params: () => this.placement()?.widget,
    loader: async ({ params }) =>
      (await this.building.widgetSettings(params)) ?? null,
  });

  protected take(placement: WidgetPlacement): void {
    this.choice.answer(placement);
    this.closed.emit();
  }
}
