import { NgTemplateOutlet } from '@angular/common';
import {
  Component,
  DOCUMENT,
  ElementRef,
  Injector,
  afterNextRender,
  afterRenderEffect,
  computed,
  inject,
  input,
  signal,
  viewChildren,
} from '@angular/core';
import { LayoutItem, Only } from '@marketplace/core/layout/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { STEPS_DEFAULTS, readStepsOptions } from '../steps-options';
import { StepsHere, stepsOn } from '../steps-on';

/**
 * One step at a time, with a line above it that shows what is done and what comes.
 * In a narrow place it leaves out the names, and the buttons stay at the bottom.
 */
@Component({
  selector: 'layout-steps',
  imports: [NgTemplateOutlet, Only, TextPipe],
  templateUrl: './steps.html',
  styleUrl: './steps.scss',
  host: { '(window:resize)': 'settle()' },
})
export class Steps {
  readonly items = input.required<readonly LayoutItem[]>();
  readonly options = input(STEPS_DEFAULTS, { transform: readStepsOptions });

  private readonly window = inject(DOCUMENT).defaultView;
  private readonly injector = inject(Injector);
  private readonly headings = viewChildren<ElementRef<HTMLElement>>('heading');
  private readonly chosen = signal<string | undefined>(undefined);
  /** The furthest step seen. Going back doesn't take it away. */
  protected readonly furthest = signal(0);
  protected readonly current = computed(() =>
    Math.max(
      0,
      this.items().findIndex(({ id }) => id === this.chosen()),
    ),
  );
  /** Both are known from the start, so there is a step before any JavaScript runs. */
  protected readonly phone = computed(() =>
    stepsOn('phone', this.items(), this.chosen()),
  );
  protected readonly desktop = computed(() =>
    stepsOn('desktop', this.items(), this.chosen()),
  );

  constructor() {
    afterRenderEffect(() => this.settle());
  }

  /** Chooses what this screen shows already, in case it doesn't have what was chosen. */
  protected settle(): void {
    this.choose(this.here()[1]);
  }

  /** What `coreOnly` needs for something that one of the screens may not have. */
  protected onlyOn(phone: boolean, desktop: boolean): LayoutItem['only'] {
    if (phone === desktop) return undefined;
    return phone ? 'phone' : 'desktop';
  }

  protected move(by: 1 | -1): void {
    this.go(this.here()[1 + by]);
  }

  protected go(step?: LayoutItem): void {
    this.choose(step);
    // The heading is still hidden now. It can get the focus once it is shown.
    afterNextRender(
      () => this.headings()[this.current()]?.nativeElement.focus(),
      { injector: this.injector },
    );
  }

  private here(): StepsHere {
    const isPhone = this.window?.matchMedia?.('(width < 48rem)').matches;
    return isPhone ? this.phone() : this.desktop();
  }

  private choose(step?: LayoutItem): void {
    this.chosen.set(step?.id);
    this.furthest.update((furthest) => Math.max(furthest, this.current()));
  }
}
