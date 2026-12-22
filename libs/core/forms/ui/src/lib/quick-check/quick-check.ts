import { Component, inject, input, output, signal } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Button } from '@marketplace/design-system/button';
import { Icon } from '@marketplace/design-system/icon';
import { Input } from '@marketplace/design-system/input';
import { UniqueIds } from '@marketplace/toolkit/ids';

/** What we say to what somebody typed in. */
export interface CheckAnswer {
  readonly asked: string;
  readonly isGood: boolean;
  /** May name what was asked: `{answer} fits`. */
  readonly text: string;
  readonly note?: string;
}

/** One question with a field, and the answer right below it. */
@Component({
  selector: 'core-quick-check',
  imports: [Button, Icon, Input, TextPipe],
  templateUrl: './quick-check.html',
  styleUrl: './quick-check.scss',
})
export class QuickCheck {
  readonly question = input.required<string>();
  readonly submitLabel = input('Check');
  /** For who doesn't know what to type. */
  readonly examples = input<readonly string[]>([]);
  readonly answer = input<CheckAnswer>();
  readonly asked = output<string>();

  protected readonly id = inject(UniqueIds).next('core-quick-check');
  protected readonly typed = signal('');

  protected ask(asked: string): void {
    this.typed.set(asked);
    this.asked.emit(asked.trim());
  }
}
