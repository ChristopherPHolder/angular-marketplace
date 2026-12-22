import { NgTemplateOutlet } from '@angular/common';
import {
  Component,
  ElementRef,
  computed,
  input,
  viewChildren,
} from '@angular/core';
import { Options } from '@marketplace/core/configuration/util';
import { LayoutItem } from '@marketplace/core/layout/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { StepProgress } from '../step-progress';
import { readStepsOptions } from '../steps-options';

/** All steps in a list above or beside the open one, to see what is done and what comes. */
@Component({
  selector: 'layout-steps-desktop',
  imports: [NgTemplateOutlet, TextPipe],
  templateUrl: './steps-desktop.html',
  styleUrl: './steps-desktop.scss',
})
export class StepsDesktop {
  readonly items = input.required<readonly LayoutItem[]>();
  readonly options = input<Options>({});

  protected readonly settings = computed(() =>
    readStepsOptions(this.options()),
  );
  protected readonly progress = new StepProgress(this.items, this.settings);
  private readonly headings = viewChildren<ElementRef<HTMLElement>>('heading');

  protected go(to: number): void {
    this.progress.open(to);
    // The heading is still hidden now. It can get the focus once it is shown.
    setTimeout(() => this.headings()[to]?.nativeElement.focus());
  }
}
