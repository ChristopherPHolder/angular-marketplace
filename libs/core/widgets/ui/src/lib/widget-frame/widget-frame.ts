import { NgTemplateOutlet } from '@angular/common';
import {
  Component,
  TemplateRef,
  booleanAttribute,
  contentChild,
  input,
} from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingLook, LoadingState } from '@marketplace/design-system/skeleton';

/** The part of a resource a frame looks at. */
export interface Loaded {
  hasValue(): boolean;
  error(): unknown;
  reload(): unknown;
}

/**
 * What stands around the content of a widget: its heading, and what to say while
 * it loads, when there is nothing and when that didn't work. The template in it
 * is drawn once there is something to show:
 *
 * ```html
 * <core-widget-frame [of]="tours" [heading]="options.title" [isEmpty]="!tours.value()?.length" empty="No tours today">
 *   <ng-template>…</ng-template>
 * </core-widget-frame>
 * ```
 */
@Component({
  selector: 'core-widget-frame',
  imports: [EmptyState, ErrorMessage, LoadingState, NgTemplateOutlet, TextPipe],
  templateUrl: './widget-frame.html',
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
  host: { '[hidden]': "whenEmpty() === 'hide' && nothing()" },
})
export class WidgetFrame {
  /** What it waits for. Without it, there is nothing to load. */
  readonly of = input<Loaded>();
  /** Without one, something around the widget says it already. */
  readonly heading = input('');
  /** The page has nothing this could be about, such as a listing. */
  readonly isMissing = input(false, { transform: booleanAttribute });
  readonly missing = input('Open a listing to see this');
  readonly isEmpty = input(false, { transform: booleanAttribute });
  readonly empty = input('There is nothing in it yet');
  readonly whenEmpty = input<'hide' | 'say'>('say');
  readonly failure = input('Something went wrong');
  /** What the content looks like, to keep its place while it loads. */
  readonly like = input<LoadingLook>('text');
  readonly count = input<number>();
  readonly size = input<string>();

  protected readonly content = contentChild.required(TemplateRef);

  protected nothing(): boolean {
    return this.isMissing() || (this.isLoaded() && this.isEmpty());
  }

  protected isLoaded(): boolean {
    return this.of()?.hasValue() ?? true;
  }
}
