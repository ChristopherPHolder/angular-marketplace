import {
  Component,
  ElementRef,
  Injector,
  afterNextRender,
  inject,
  input,
  output,
} from '@angular/core';
import { TitledText } from '@marketplace/core/editor/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Icon } from '@marketplace/design-system/icon';
import { Input } from '@marketplace/design-system/input';
import { Textarea } from '@marketplace/design-system/textarea';

/** Titles with a text each: the steps of something, or questions and answers. */
@Component({
  selector: 'core-items-fields',
  imports: [Icon, Input, TextPipe, Textarea],
  template: `
    <ol>
      @for (item of items(); track $index) {
        <li>
          <input
            dsInput
            [attr.aria-label]="titleLabel() | text"
            [placeholder]="titleLabel() | text"
            [value]="item.title"
            [disabled]="disabled()"
            (valueChange)="change($index, { title: $event })"
          />
          <button
            type="button"
            [attr.aria-label]="'Remove {what}' | text: { what: item.title }"
            [disabled]="disabled() || items().length === 1"
            (click)="remove($index)"
          >
            <ds-icon name="close" [size]="18" />
          </button>
          <textarea
            dsTextarea
            [attr.aria-label]="textLabel() | text"
            [placeholder]="textLabel() | text"
            [value]="item.text"
            [disabled]="disabled()"
            (valueChange)="change($index, { text: $event })"
          ></textarea>
        </li>
      }
    </ol>
    <button type="button" class="add" [disabled]="disabled()" (click)="add()">
      <ds-icon name="plus" [size]="18" /> {{ addLabel() | text }}
    </button>
  `,
  styleUrl: './items-fields.scss',
})
export class ItemsFields {
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly injector = inject(Injector);

  readonly items = input.required<readonly TitledText[]>();
  /** In English, like the two others. */
  readonly titleLabel = input.required<string>();
  readonly textLabel = input.required<string>();
  readonly addLabel = input.required<string>();
  readonly disabled = input(false);
  readonly changed = output<readonly TitledText[]>();

  protected change(at: number, changes: Partial<TitledText>): void {
    this.changed.emit(
      this.items().with(at, { ...this.items()[at], ...changes }),
    );
  }

  protected remove(at: number): void {
    this.changed.emit(this.items().toSpliced(at, 1));
  }

  protected add(): void {
    this.changed.emit([...this.items(), { title: '', text: '' }]);
    afterNextRender(
      () =>
        this.host.nativeElement
          .querySelector<HTMLElement>('li:last-child input')
          ?.focus(),
      { injector: this.injector },
    );
  }
}
