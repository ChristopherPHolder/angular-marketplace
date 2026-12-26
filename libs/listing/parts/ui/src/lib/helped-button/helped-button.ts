import { Component, computed, inject, input, signal } from '@angular/core';
import { Actions } from '@marketplace/core/actions/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Icon } from '@marketplace/design-system/icon';
import { HelpedKind } from '@marketplace/listing/parts/util';

/** “This helped me”, with how many said so. Nothing where a market doesn’t ask. */
@Component({
  selector: 'listing-helped-button',
  imports: [Icon, TextPipe],
  template: `
    @if (isAvailable()) {
      <button
        type="button"
        [class.pressed]="wasPressed()"
        [attr.aria-pressed]="hasHelped()"
        (click)="press()"
      >
        <ds-icon name="thumbs-up" [size]="16" [filled]="hasHelped()" />
        {{ 'This helped me' | text }}
        @if (count(); as count) {
          <span>{{ count }}</span>
        }
      </button>
    }
  `,
  styleUrl: './helped-button.scss',
})
export class HelpedButton {
  readonly kind = input.required<HelpedKind>();
  readonly of = input.required<string>();
  /** By now, where a page counts along. */
  readonly count = input.required<number>();

  private readonly actions = inject(Actions);
  private readonly action = computed(() => ({
    name: `${this.kind()}.helped`,
    params: { id: this.of() },
  }));
  protected readonly isAvailable = computed(() =>
    this.actions.isAvailable(this.action().name),
  );
  protected readonly hasHelped = computed(() =>
    this.actions.isOn(this.action()),
  );
  protected readonly wasPressed = signal(false);

  protected press(): void {
    this.wasPressed.set(true);
    void this.actions.run(this.action());
  }
}
