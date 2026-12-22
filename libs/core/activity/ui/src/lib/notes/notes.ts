import {
  Component,
  ElementRef,
  Injector,
  afterNextRender,
  booleanAttribute,
  computed,
  inject,
  input,
  linkedSignal,
  output,
  signal,
} from '@angular/core';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { Alert } from '@marketplace/design-system/alert';
import { Button } from '@marketplace/design-system/button';
import { FormField } from '@marketplace/design-system/form-field';
import { Textarea } from '@marketplace/design-system/textarea';

export interface Note {
  readonly id: string;
  readonly at: string;
  readonly personName: string;
  readonly text: string;
  /** Only those can be removed. */
  readonly isMine: boolean;
}

/** What people on one side write down about something, and only they can read. */
@Component({
  selector: 'core-notes',
  imports: [Alert, Button, DatePipe, FormField, TextPipe, Textarea],
  templateUrl: './notes.html',
  styleUrl: './notes.scss',
})
export class Notes {
  readonly notes = input.required<readonly Note[]>();
  readonly busy = input(false, { transform: booleanAttribute });
  readonly problem = input<string>();

  /** What somebody wrote. It stays in the field until it is one of `notes`. */
  readonly written = output<string>();
  readonly removed = output<Note>();

  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly injector = inject(Injector);

  protected readonly draft = linkedSignal<readonly Note[], string>({
    source: this.notes,
    computation: (notes, previous) => {
      const draft = previous?.value ?? '';
      const isKept = notes.some(
        (note) =>
          note.isMine &&
          note.text === draft.trim() &&
          !previous?.source.some(({ id }) => id === note.id),
      );
      return isKept ? '' : draft;
    },
  });
  protected readonly newestFirst = computed(() =>
    this.notes().toSorted((a, b) => b.at.localeCompare(a.at)),
  );
  /** The one somebody wants to remove, until they are sure. */
  protected readonly asked = signal<string | undefined>(undefined);

  protected write(event: Event): void {
    event.preventDefault();
    const text = this.draft().trim();
    if (text && !this.busy()) this.written.emit(text);
  }

  protected ask(id: string): void {
    this.asked.set(id);
    this.focus('.sure');
  }

  protected keep(id: string): void {
    this.asked.set(undefined);
    this.focus(`[data-note="${id}"] .remove`);
  }

  protected remove(note: Note): void {
    this.asked.set(undefined);
    this.removed.emit(note);
    this.focus('textarea');
  }

  private focus(selector: string): void {
    afterNextRender(
      () =>
        this.host.nativeElement.querySelector<HTMLElement>(selector)?.focus(),
      { injector: this.injector },
    );
  }
}
