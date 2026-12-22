import { NgTemplateOutlet } from '@angular/common';
import {
  Component,
  ElementRef,
  computed,
  input,
  signal,
  viewChildren,
} from '@angular/core';
import { Options } from '@marketplace/core/configuration/util';
import { LayoutItem } from '@marketplace/core/layout/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { TabKeys } from '../tab-keys';
import { readTabsOptions } from '../tabs-options';

let instances = 0;

/**
 * A bar of rounded tabs that scrolls sideways and stays at the top.
 * Each tab ends with a button to the next, so a thumb doesn't need to go back up.
 */
@Component({
  selector: 'layout-tabs-phone',
  imports: [NgTemplateOutlet, TabKeys, TextPipe],
  templateUrl: './tabs-phone.html',
  styleUrl: './tabs-phone.scss',
})
export class TabsPhone {
  readonly items = input.required<readonly LayoutItem[]>();
  readonly options = input<Options>({});

  protected readonly settings = computed(() => readTabsOptions(this.options()));
  protected readonly id = `layout-tabs-phone-${instances++}`;
  private readonly tabs = viewChildren<ElementRef<HTMLElement>>('tab');
  private readonly chosen = signal(0);
  protected readonly current = computed(() =>
    Math.min(this.chosen(), Math.max(0, this.items().length - 1)),
  );

  protected open(index: number): void {
    this.chosen.set(index);
    // Missing in tests, which have no layout.
    this.tabs()[index]?.nativeElement.scrollIntoView?.({
      inline: 'center',
      block: 'nearest',
    });
  }

  protected openNext(): void {
    const next = this.current() + 1;
    this.tabs()[next]?.nativeElement.focus({ preventScroll: true });
    this.open(next);
  }
}
