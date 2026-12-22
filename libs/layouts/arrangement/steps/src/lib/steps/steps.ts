import { NgTemplateOutlet } from '@angular/common';
import {
  Component,
  ElementRef,
  Injector,
  afterNextRender,
  computed,
  inject,
  input,
  linkedSignal,
  viewChild,
  viewChildren,
} from '@angular/core';
import { OpenItem } from '@marketplace/core/layout/ui';
import { LayoutItem, Only } from '@marketplace/core/layout/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { STEPS_OPTIONS } from '../steps-options';

/**
 * One step at a time, with a line above it that shows what is done and what comes.
 * In a narrow place it leaves out the names, and the buttons stay at the bottom.
 */
@Component({
  selector: 'layout-steps',
  imports: [NgTemplateOutlet, Only, OpenItem, TextPipe],
  templateUrl: './steps.html',
  styleUrl: './steps.scss',
})
export class Steps {
  readonly items = input.required<readonly LayoutItem[]>();
  readonly options = input(STEPS_OPTIONS.standard, {
    transform: STEPS_OPTIONS.read,
  });

  private readonly injector = inject(Injector);
  private readonly opened = viewChild.required<OpenItem<LayoutItem>>(OpenItem);
  private readonly headings = viewChildren<ElementRef<HTMLElement>>('heading');
  private readonly current = computed(() =>
    this.items().findIndex((item) => item === this.opened().current()),
  );
  /** The furthest step seen. Going back doesn't take it away. */
  protected readonly furthest = linkedSignal<number, number>({
    source: this.current,
    computation: (current, before) => Math.max(current, before?.value ?? 0),
  });

  /** So screen readers read the step, and the keyboard goes on from there. */
  protected focusStep(): void {
    // The heading is still hidden now. It can get the focus once it is shown.
    afterNextRender(
      () => this.headings()[this.current()]?.nativeElement.focus(),
      { injector: this.injector },
    );
  }
}
