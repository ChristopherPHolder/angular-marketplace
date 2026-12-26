import {
  Component,
  ElementRef,
  afterNextRender,
  input,
  output,
  viewChild,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Button } from '@marketplace/design-system/button';
import { Icon } from '@marketplace/design-system/icon';

/**
 * Takes the place of a form once it was sent: that it worked, and what happens
 * next. Content is where to go from here, such as links.
 */
@Component({
  selector: 'core-form-success',
  imports: [Button, Icon, TextPipe],
  template: `<ds-icon name="success" [size]="40" />
    <h2 tabindex="-1" #title>{{ heading() | text }}</h2>
    <p>
      <ng-content />
      @if (canRepeat()) {
        <button type="button" dsButton variant="ghost" (click)="again.emit()">
          {{ 'Do another one' | text }}
        </button>
      }
    </p>`,
  styleUrl: './form-success.scss',
})
export class FormSuccess {
  /** Such as `We have it. You hear from us within a day.` */
  readonly heading = input.required<string>();
  /** Nobody pays the same bag twice. */
  readonly canRepeat = input(true);
  readonly again = output();

  private readonly title = viewChild.required<ElementRef<HTMLElement>>('title');

  constructor() {
    // The button somebody pressed is gone, so the keyboard goes where the news is.
    afterNextRender(() => this.title().nativeElement.focus());
  }
}
