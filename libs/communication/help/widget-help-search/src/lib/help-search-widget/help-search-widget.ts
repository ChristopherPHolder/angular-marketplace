import { Component, computed, signal } from '@angular/core';
import { CheckAnswer, QuickCheck } from '@marketplace/core/forms/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { WidgetFrame } from '@marketplace/core/widgets/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import {
  HelpSearchOptions,
  readHelpSearchOptions,
} from '../help-search-options';

/** Says where to look before somebody has to write to us. */
@Component({
  selector: 'communication-help-search-widget',
  imports: [QuickCheck, TextPipe, WidgetFrame],
  template: `<core-widget-frame [heading]="label ? '' : options.title"
    ><ng-template>
      <div class="view">
        <core-quick-check
          [question]="options.question | text"
          [submitLabel]="'Search' | text"
          [examples]="examples()"
          [answer]="answer()"
          (asked)="check($event)"
        /></div></ng-template
  ></core-widget-frame>`,
  styles: `
    .view {
      display: block;
      max-inline-size: 40rem;
    }
  `,
})
export class HelpSearchWidget {
  private readonly widget = injectWidget<HelpSearchOptions>();
  protected readonly label = this.widget.label;
  protected readonly options = readHelpSearchOptions(this.widget.options);
  protected readonly answer = signal<CheckAnswer | undefined>(undefined);

  /** Fits when something we know has every word of it. */
  protected check(asked: string): void {
    const words = asked.toLowerCase().split(/\s+/).filter(Boolean);
    if (!words.length) return this.answer.set(undefined);
    const known = this.options.known.find(({ name }) =>
      words.every((word) => name.toLowerCase().includes(word)),
    );
    this.answer.set({
      asked,
      isGood: Boolean(known),
      text: known
        ? 'We have something about {answer}'
        : 'Nothing about {answer} yet. Write to us.',
      note: known?.note ?? '',
    });
  }
  protected readonly examples = computed(() =>
    this.options.examples.map((one) => one.text),
  );
}
