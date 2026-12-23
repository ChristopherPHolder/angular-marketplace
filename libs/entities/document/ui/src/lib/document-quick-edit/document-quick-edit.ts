import {
  Component,
  computed,
  input,
  linkedSignal,
  output,
} from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import {
  DOCUMENT_ABOUT_KIND_OPTIONS,
  DOCUMENT_KIND_OPTIONS,
  DOCUMENT_VISIBILITY_OPTIONS,
  Document,
} from '@marketplace/entities/document/model';

/** The few things about one document that change often, without its whole form. */
@Component({
  selector: 'entity-document-quick-edit',
  imports: [NumberPipe, TextPipe],
  templateUrl: './document-quick-edit.html',
  styleUrl: './document-quick-edit.scss',
})
export class DocumentQuickEdit {
  readonly document = input.required<Document>();
  /** Only what was changed. */
  readonly saved = output<Partial<Document>>();

  private readonly start = computed(() => ({
    title: this.document().title ?? '',
    kind: this.document().kind ?? '',
    visibility: this.document().visibility ?? '',
    summary: this.document().summary ?? '',
    text: this.document().text ?? '',
    fileName: this.document().fileName ?? '',
    aboutKind: this.document().aboutKind ?? '',
    aboutId: this.document().aboutId ?? '',
  }));
  protected readonly draft = linkedSignal<Record<string, unknown>>(() => ({
    ...this.start(),
  }));
  protected readonly changed = computed(() => {
    const start: Record<string, unknown> = this.start();
    return Object.keys(start).filter((key) => this.draft()[key] !== start[key]);
  });
  protected readonly DOCUMENT_KIND_OPTIONS = DOCUMENT_KIND_OPTIONS;
  protected readonly DOCUMENT_VISIBILITY_OPTIONS = DOCUMENT_VISIBILITY_OPTIONS;
  protected readonly DOCUMENT_ABOUT_KIND_OPTIONS = DOCUMENT_ABOUT_KIND_OPTIONS;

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
      title: String(draft['title']),
      kind: draft['kind'] as Document['kind'],
      visibility: draft['visibility'] as Document['visibility'],
      summary: String(draft['summary']),
      text: String(draft['text']),
      fileName: String(draft['fileName']),
      aboutKind: draft['aboutKind'] as Document['aboutKind'],
      aboutId: String(draft['aboutId']),
    };
    const changed = this.changed();
    this.saved.emit(
      Object.fromEntries(
        Object.entries(all).filter(([key]) => changed.includes(key)),
      ),
    );
  }
}
