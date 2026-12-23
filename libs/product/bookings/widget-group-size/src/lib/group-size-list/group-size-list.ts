import { Component, input, output } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Radio, RadioOption } from '@marketplace/design-system/radio';
import { GroupSizeChoice } from '../group-size-choice';
import { GroupSizeOptions } from '../group-size-options';

/** All of them with what there is to say about each. */
@Component({
  selector: 'product-group-size-list',
  imports: [Radio, RadioOption, TextPipe],
  template: `<ds-radio
    appearance="card"
    [label]="options().title | text"
    [value]="chosen()"
    (valueChange)="picked.emit($event)"
  >
    @for (choice of choices(); track choice.id) {
      <ds-radio-option [value]="choice.id" [description]="choice.text">{{
        choice.name
      }}</ds-radio-option>
    }
  </ds-radio>`,
})
export class GroupSizeList {
  readonly options = input.required<GroupSizeOptions>();
  readonly choices = input.required<readonly GroupSizeChoice[]>();
  readonly chosen = input.required<string>();
  readonly picked = output<string>();
}
