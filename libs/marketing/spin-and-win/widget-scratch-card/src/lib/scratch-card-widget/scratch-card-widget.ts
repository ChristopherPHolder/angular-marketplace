import { Component, computed, linkedSignal } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Radio, RadioOption } from '@marketplace/design-system/radio';
import { ScratchCardChoice } from '../scratch-card-choice';
import {
  ScratchCardOptions,
  readScratchCardOptions,
} from '../scratch-card-options';

/** Scratch one of three fields. */
@Component({
  selector: 'marketing-scratch-card-widget',
  imports: [Radio, RadioOption, TextPipe],
  template: `@if (!label) {
      <h2>{{ options.title | text }}</h2>
    }
    <ds-radio
      appearance="card"
      [label]="options.title | text"
      [value]="chosen()"
      (valueChange)="pick($event)"
    >
      @for (choice of choices(); track choice.id) {
        <ds-radio-option
          [value]="choice.id"
          [description]="choice.text | text"
          >{{ choice.name | text }}</ds-radio-option
        >
      }
    </ds-radio>`,
  styles: `
    :host {
      display: block;
      container-type: inline-size;
    }
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.375rem / 1.3 var(--font-heading);
      text-wrap: balance;
    }
  `,
})
export class ScratchCardWidget {
  private readonly widget = injectWidget<ScratchCardOptions>();
  protected readonly label = this.widget.label;
  protected readonly options = readScratchCardOptions(this.widget.options);
  protected readonly choices = computed((): readonly ScratchCardChoice[] =>
    this.options.rows.map(({ name, text }) => ({ id: name, name, text })),
  );
  protected readonly chosen = linkedSignal(() => this.choices()[0]?.id ?? '');

  protected pick(id: string): void {
    this.chosen.set(id);
  }
}
