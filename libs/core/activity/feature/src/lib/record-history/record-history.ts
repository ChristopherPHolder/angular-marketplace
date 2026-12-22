import {
  Component,
  booleanAttribute,
  computed,
  inject,
  input,
  resource,
} from '@angular/core';
import { RecordHistories } from '@marketplace/core/activity/data-access';
import { ActivityLog, Notes } from '@marketplace/core/activity/ui';
import {
  Note,
  RecordFields,
  logOf,
  notesOf,
} from '@marketplace/core/activity/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Attempt } from '@marketplace/core/errors/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { recordWords } from './record-words';

/**
 * Next to any record: what happened to it, and the notes of one's own side.
 * `<core-record-history entities="listings" [id]="listing.id" [fields]="FIELDS" [seen]="listing" />`
 */
@Component({
  selector: 'core-record-history',
  imports: [ActivityLog, ErrorMessage, LoadingState, Notes, TextPipe],
  templateUrl: './record-history.html',
  styleUrl: './record-history.scss',
})
export class RecordHistory {
  private readonly histories = inject(RecordHistories);
  private readonly texts = inject(Texts);

  /** Its plural, as in the addresses of the backend. */
  readonly entities = input.required<string>();
  readonly id = input.required<string>();
  /** What its fields are called. The others aren't worth telling. */
  readonly fields = input.required<RecordFields>();
  /** The record itself. When it changes, there is something new to tell. */
  readonly seen = input<unknown>();
  /** People who only look can read notes, but write none. */
  readonly readonly = input(false, { transform: booleanAttribute });

  protected readonly record = computed(() => ({
    entities: this.entities(),
    id: this.id(),
  }));
  protected readonly history = resource({
    params: () => ({ record: this.record(), seen: this.seen() }),
    loader: ({ params }) => this.histories.of(params.record),
  });
  private readonly entries = computed(() =>
    this.history.hasValue() ? this.history.value() : [],
  );
  protected readonly log = computed(() =>
    logOf(this.entries(), recordWords(this.fields(), this.texts)),
  );
  protected readonly notes = computed(() => notesOf(this.entries()));
  protected readonly saving = new Attempt();

  protected async write(text: string): Promise<void> {
    await this.saving.run(async () => {
      const note = await this.histories.note(this.record(), text);
      this.history.update((all = []) => [...all, note]);
    });
  }

  protected async remove(note: Note): Promise<void> {
    await this.saving.run(async () => {
      await this.histories.forget(this.record(), note.id);
      this.history.update((all = []) => all.filter(({ id }) => id !== note.id));
    });
  }
}
