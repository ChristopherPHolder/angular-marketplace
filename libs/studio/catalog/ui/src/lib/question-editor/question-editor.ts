import {
  Component,
  computed,
  inject,
  input,
  linkedSignal,
  output,
  signal,
} from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/configuration/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { Button } from '@marketplace/design-system/button';
import { DragList } from '@marketplace/design-system/drag-list';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { SelectOption } from '@marketplace/design-system/select';
import { AttributeDrawer } from '../attribute-drawer/attribute-drawer';
import { AttributeTraits } from '../attribute-traits/attribute-traits';
import { QuestionPicker } from '../question-picker/question-picker';
import { KnownQuestion, Question, ask, change, drop, take } from '../questions';

/** How often a question was answered so far, to know what a change costs. */
export interface Answered {
  /** How many were read. */
  readonly read: number;
  readonly answered: (attribute: string) => number;
}

/** Everything that is asked about a kind of something, in its order. */
@Component({
  selector: 'studio-question-editor',
  imports: [
    AttributeDrawer,
    AttributeTraits,
    Button,
    DragList,
    EmptyState,
    QuestionPicker,
    TextPipe,
  ],
  templateUrl: './question-editor.html',
  styleUrl: './question-editor.scss',
})
export class QuestionEditor {
  /** The name of what is asked about. Another one closes what is open. */
  readonly about = input.required<string>();
  readonly questions = input.required<readonly AttributeDefinition[]>();
  readonly fieldTypes = input.required<readonly SelectOption[]>();
  readonly known = input<readonly KnownQuestion[]>([]);
  /** Why it helps to ask what others ask. */
  readonly why = input<string>();
  readonly answers = input<Answered>();
  readonly locked = input(false);
  /** Where nothing is asked yet. */
  readonly emptyHeading = input.required<string>();
  readonly emptyText = input.required<string>();
  readonly changed = output<readonly AttributeDefinition[]>();

  private readonly texts = inject(Texts);
  /** The name of the question somebody changes. */
  protected readonly opened = linkedSignal<string, string | undefined>({
    source: this.about,
    computation: () => undefined,
  });
  protected readonly isAsking = signal(false);
  protected readonly attribute = computed(() =>
    this.questions().find(({ name }) => name === this.opened()),
  );
  protected readonly groups = computed(() => {
    const groups = this.questions().map(({ group }) => group);
    return [...new Set(groups)].filter((group) => group !== undefined);
  });

  protected readonly typeOf = ({ type }: AttributeDefinition) =>
    this.fieldTypes().find(({ value }) => value === type)?.label ?? type;
  protected readonly nameHandle = ({ label }: AttributeDefinition) =>
    this.texts.text('Move {question}', { question: this.texts.text(label) });
  protected readonly namePlace = (
    { label }: AttributeDefinition,
    place: number,
    total: number,
  ) =>
    this.texts.text('{question}, {place} of {total}', {
      question: this.texts.text(label),
      place,
      total,
    });

  /** Its form opens next, because a type alone says little. */
  protected ask(question: Question): void {
    const questions = ask(this.questions(), question);
    this.changed.emit(questions);
    this.opened.set(questions.at(-1)?.name);
  }

  protected take(attribute: AttributeDefinition): void {
    this.changed.emit(take(this.questions(), attribute));
  }

  protected change(attribute: AttributeDefinition): void {
    this.changed.emit(change(this.questions(), attribute));
  }

  protected drop(): void {
    this.changed.emit(drop(this.questions(), this.opened() ?? ''));
    this.opened.set(undefined);
  }
}
