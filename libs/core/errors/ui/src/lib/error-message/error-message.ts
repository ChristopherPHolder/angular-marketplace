import {
  ChangeDetectionStrategy,
  Component,
  input,
  output,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

/** Takes the place of something that failed, and leaves the rest of the page alone. */
@Component({
  selector: 'core-error-message',
  imports: [TextPipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './error-message.html',
  styleUrl: './error-message.scss',
})
export class ErrorMessage {
  /** In English: it goes through the market's texts. */
  readonly message = input('Something went wrong');
  /** Switch off when trying the same again can't help. */
  readonly canRetry = input(true);

  readonly retry = output<void>();
}
