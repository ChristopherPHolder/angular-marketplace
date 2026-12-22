import { Component, computed, input, signal } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Button } from '@marketplace/design-system/button';

interface Line {
  readonly what: string;
  readonly before?: string;
  readonly after?: string;
}

const AT_FIRST = 6;

/** What was, and what it becomes, line by line. Colors are shown as well as written. */
@Component({
  selector: 'studio-change-list',
  imports: [Button, TextPipe],
  templateUrl: './change-list.html',
  styleUrl: './change-list.scss',
})
export class ChangeList {
  readonly lines = input.required<readonly Line[]>();

  protected readonly showsAll = signal(false);
  protected readonly shown = computed(() =>
    this.showsAll() ? this.lines() : this.lines().slice(0, AT_FIRST),
  );

  protected isColor(value: string): boolean {
    return /^(#|rgb|hsl|oklch)/.test(value);
  }
}
