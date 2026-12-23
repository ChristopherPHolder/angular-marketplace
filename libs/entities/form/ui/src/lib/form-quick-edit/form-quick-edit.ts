import {
  Component,
  computed,
  input,
  linkedSignal,
  output,
} from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import { FORM_KIND_OPTIONS, Form } from '@marketplace/entities/form/model';

/** The few things about one form that change often, without its whole form. */
@Component({
  selector: 'entity-form-quick-edit',
  imports: [NumberPipe, TextPipe],
  templateUrl: './form-quick-edit.html',
  styleUrl: './form-quick-edit.scss',
})
export class FormQuickEdit {
  readonly form = input.required<Form>();
  /** Only what was changed. */
  readonly saved = output<Partial<Form>>();

  private readonly start = computed(() => ({
    name: this.form().name ?? '',
    kind: this.form().kind ?? '',
    intro: this.form().intro ?? '',
    button: this.form().button ?? '',
    thanks: this.form().thanks ?? '',
    language: this.form().language ?? '',
    needsAccount: this.form().needsAccount ?? false,
    once: this.form().once ?? false,
  }));
  protected readonly draft = linkedSignal<Record<string, unknown>>(() => ({
    ...this.start(),
  }));
  protected readonly changed = computed(() => {
    const start: Record<string, unknown> = this.start();
    return Object.keys(start).filter((key) => this.draft()[key] !== start[key]);
  });
  protected readonly FORM_KIND_OPTIONS = FORM_KIND_OPTIONS;

  protected set(field: string, value: unknown): void {
    this.draft.update((draft) => ({ ...draft, [field]: value }));
  }

  protected reset(): void {
    this.draft.set({ ...this.start() });
  }

  protected save(event: Event): void {
    event.preventDefault();
    const draft = this.draft();
    const all = {
      name: String(draft['name']),
      kind: draft['kind'] as Form['kind'],
      intro: String(draft['intro']),
      button: String(draft['button']),
      thanks: String(draft['thanks']),
      language: String(draft['language']),
      needsAccount: Boolean(draft['needsAccount']),
      once: Boolean(draft['once']),
    };
    const changed = this.changed();
    this.saved.emit(
      Object.fromEntries(
        Object.entries(all).filter(([key]) => changed.includes(key)),
      ),
    );
  }
}
