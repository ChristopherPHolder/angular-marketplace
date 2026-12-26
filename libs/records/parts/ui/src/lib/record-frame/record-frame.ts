import { NgTemplateOutlet } from '@angular/common';
import {
  Component,
  TemplateRef,
  booleanAttribute,
  computed,
  contentChild,
  input,
} from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { ThingsPipe } from '@marketplace/core/kinds/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingLook, LoadingState } from '@marketplace/design-system/skeleton';
import { RecordFeed } from '@marketplace/records/parts/util';

/** What every widget about records lets a market choose. */
export interface RecordFrameOptions {
  readonly title: string;
  readonly empty: string;
  readonly whenEmpty: 'hide' | 'say';
}

/**
 * What stands around records in a widget: the heading, and what to say while
 * they load, when there are none and when that didn't work. The template in it
 * is drawn once there is something to show.
 */
@Component({
  selector: 'records-frame',
  imports: [
    EmptyState,
    ErrorMessage,
    LoadingState,
    NgTemplateOutlet,
    TextPipe,
    ThingsPipe,
  ],
  templateUrl: './record-frame.html',
  styles: `
    :host {
      display: block;
      container-type: inline-size;
    }
    :host([hidden]) {
      display: none;
    }
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.375rem / 1.3 var(--font-heading);
      text-wrap: balance;
    }
  `,
  host: {
    '[hidden]': "options().whenEmpty === 'hide' && nothing()",
  },
})
export class RecordFrame {
  readonly feed = input.required<RecordFeed>();
  readonly options = input.required<RecordFrameOptions>();
  /** Something around the widget says its title already. */
  readonly headless = input(false, { transform: booleanAttribute });
  /** Whether there is nothing to show, where that takes more than having none. */
  readonly isEmpty = input<boolean>();
  /** What the records look like while they load. */
  readonly like = input<LoadingLook>('list');

  protected readonly content = contentChild.required(TemplateRef);
  protected readonly nothing = computed(() => {
    const items = this.feed().items();
    return items && (this.isEmpty() ?? !items.length);
  });
}
