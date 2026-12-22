import { NgTemplateOutlet } from '@angular/common';
import {
  Component,
  ElementRef,
  Injector,
  TemplateRef,
  afterNextRender,
  computed,
  contentChild,
  inject,
  input,
  linkedSignal,
  model,
  output,
} from '@angular/core';
import { FormValueControl } from '@angular/forms/signals';
import {
  FieldSchema,
  FormValues,
  startingValues,
} from '@marketplace/core/forms/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { Button } from '@marketplace/design-system/button';
import { DragList } from '@marketplace/design-system/drag-list';
import { Icon } from '@marketplace/design-system/icon';
import { UniqueIds } from '@marketplace/toolkit/ids';

export const UNTITLED = 'Entry {number}';

/**
 * The same few questions once for each of several things, such as every
 * passenger of a trip. What is asked comes in an `<ng-template let-index>`.
 */
@Component({
  selector: 'core-group-control',
  imports: [Button, DragList, Icon, NgTemplateOutlet, TextPipe],
  templateUrl: './group-control.html',
  styleUrl: './group-control.scss',
})
export class GroupControl implements FormValueControl<readonly FormValues[]> {
  readonly field = input.required<FieldSchema>();
  readonly value = model<readonly FormValues[]>([]);
  readonly touch = output<void>();

  protected readonly questions =
    contentChild.required<TemplateRef<{ $implicit: number }>>(TemplateRef);

  private readonly ids = inject(UniqueIds);
  private readonly texts = inject(Texts);
  private readonly injector = inject(Injector);
  private readonly host: HTMLElement = inject(ElementRef).nativeElement;

  /** Every answer is a new object, so this says which one is which. */
  protected readonly keys = linkedSignal<number, readonly string[]>({
    source: () => this.value().length,
    computation: (length, previous) =>
      Array.from(
        { length },
        (_, index) => previous?.value[index] ?? this.ids.next('core-group'),
      ),
  });
  protected readonly isFull = computed(
    () => this.value().length >= (this.field().most ?? Infinity),
  );
  protected readonly canRemove = computed(
    () => this.value().length > (this.field().least ?? 0),
  );

  protected readonly moveLabel = (key: string) =>
    this.texts.text('Move {name}', { name: this.titleOf(key) });
  protected readonly placeText = (key: string, place: number, total: number) =>
    this.texts.text('{name}, {place} of {total}', {
      name: this.titleOf(key),
      place,
      total,
    });

  protected titleOf(key: string): string {
    return this.texts.text(this.field().title ?? UNTITLED, {
      number: this.keys().indexOf(key) + 1,
    });
  }

  protected add(): void {
    const { fields = [] } = this.field();
    this.value.update((groups) => [...groups, startingValues({ fields })]);
    const added = this.keys().at(-1);
    this.goTo(`[data-group="${added}"] :is(input, select, textarea)`);
  }

  /** Goes on with the one that takes its place, or the one before. */
  protected remove(key: string): void {
    const at = this.keys().indexOf(key);
    const keys = this.keys().toSpliced(at, 1);
    this.value.update((groups) => groups.toSpliced(at, 1));
    this.keys.set(keys);
    this.touch.emit();
    const next = keys[at] ?? keys[at - 1];
    this.goTo(next ? `[data-group="${next}"] .remove` : '.add', '.add');
  }

  protected arrange(keys: readonly string[]): void {
    const before = this.keys();
    this.value.update((groups) =>
      keys.map((key) => groups[before.indexOf(key)]),
    );
    this.keys.set(keys);
  }

  /** The first one there is, once everything is drawn. */
  private goTo(...selectors: readonly string[]): void {
    afterNextRender(
      () =>
        selectors
          .map((selector) => this.host.querySelector<HTMLElement>(selector))
          .find((element) => element !== null)
          ?.focus(),
      { injector: this.injector },
    );
  }
}
