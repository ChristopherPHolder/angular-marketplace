import { Component, computed, inject, input, output } from '@angular/core';
import { FeeRule } from '@marketplace/core/configuration/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { Badge } from '@marketplace/design-system/badge';
import { Button } from '@marketplace/design-system/button';
import { NamedKind } from '@marketplace/studio/markets/ui';

/** One fee in words: what it takes, and of which sales. */
@Component({
  selector: 'studio-fee-line',
  imports: [Badge, Button, TextPipe],
  templateUrl: './fee-line.html',
  styleUrl: './fee-line.scss',
})
export class FeeLine {
  readonly fee = input.required<FeeRule>();
  readonly currency = input.required<string>();
  readonly kinds = input.required<readonly NamedKind[]>();
  readonly ways = input.required<readonly NamedKind[]>();
  /** No sale ever gets to it. */
  readonly isHidden = input(false);
  readonly opened = output<void>();

  private readonly texts = inject(Texts);
  protected readonly takes = computed(() => {
    const { percent, fixed, least, most } = this.fee();
    const parts = [this.texts.text('{percent} %', { percent })];
    if (fixed)
      parts.push(
        this.texts.text('and {amount} each time', {
          amount: this.money(fixed),
        }),
      );
    if (least)
      parts.push(
        this.texts.text('at least {amount}', { amount: this.money(least) }),
      );
    if (most)
      parts.push(
        this.texts.text('at most {amount}', { amount: this.money(most) }),
      );
    return parts.join(', ');
  });
  protected readonly of = computed(() => {
    const { kinds, ways, from } = this.fee();
    const parts = [
      kinds
        ? this.name(this.kinds(), kinds)
        : this.texts.text('Everything sold here'),
      ...(ways ? [this.name(this.ways(), ways)] : []),
      ...(from
        ? [this.texts.text('from {amount}', { amount: this.money(from) })]
        : []),
    ];
    return parts.join(' · ');
  });

  private money(amount: number): string {
    return this.texts.money({ amount, currency: this.currency() });
  }

  private name(all: readonly NamedKind[], names: readonly string[]): string {
    return (
      all
        .filter(({ name }) => names.includes(name))
        .map(({ label }) => this.texts.text(label))
        .join(', ') || this.texts.text('Nothing')
    );
  }
}
