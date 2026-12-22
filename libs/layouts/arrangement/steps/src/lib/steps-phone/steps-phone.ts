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

/** One step fills the screen, with a thin bar above it and large buttons within reach of the thumb. */
@Component({
  selector: 'layout-steps-phone',
  imports: [NgTemplateOutlet, TextPipe],
  templateUrl: './steps-phone.html',
  styleUrl: './steps-phone.scss',
})
export class StepsPhone {
  readonly items = input.required<readonly LayoutItem[]>();
  readonly options = input<Options>({});

  protected readonly settings = computed(() =>
    readStepsOptions(this.options()),
  );
  protected readonly progress = new StepProgress(this.items, this.settings);
  private readonly headings = viewChildren<ElementRef<HTMLElement>>('heading');

  protected go(by: 1 | -1): void {
    this.progress.open(this.progress.current() + by);
    // The heading is still hidden now. It can get the focus once it is shown.
    setTimeout(() =>
      this.headings()[this.progress.current()]?.nativeElement.focus(),
    );
  }
}
