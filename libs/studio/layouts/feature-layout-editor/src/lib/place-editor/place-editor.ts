import { Component, computed, input, output } from '@angular/core';
import { Section } from '@marketplace/core/configuration/util';
import { toWords } from '@marketplace/core/layout/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Button } from '@marketplace/design-system/button';
import { SectionEditor } from '../section-editor/section-editor';
import { Spot } from '../spots';

/** One place of a template, such as the side, with its groups of widgets. */
@Component({
  selector: 'studio-place-editor',
  imports: [Button, SectionEditor, TextPipe],
  templateUrl: './place-editor.html',
  styleUrl: './place-editor.scss',
})
export class PlaceEditor {
  /** As in the configuration, such as `main`. */
  readonly place = input.required<string>();
  readonly sections = input<readonly Section[]>([]);
  readonly locked = input(false);

  readonly changed = output<readonly Section[]>();
  /** A widget to change, or a place for one more. */
  readonly opened = output<Spot>();

  protected readonly label = computed(() => toWords(this.place()));

  protected open(section: number, index?: number): void {
    this.opened.emit({ slot: this.place(), section, index });
  }

  protected replace(index: number, section: Section): void {
    this.changed.emit(this.sections().with(index, section));
  }

  protected remove(index: number): void {
    this.changed.emit(this.sections().toSpliced(index, 1));
  }
}
