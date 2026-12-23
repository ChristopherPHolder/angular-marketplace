import {
  Component,
  computed,
  input,
  linkedSignal,
  output,
} from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import {
  API_REQUEST_METHOD_OPTIONS,
  ApiRequest,
} from '@marketplace/entities/api-request/model';

/** The few things about one request that change often, without its whole form. */
@Component({
  selector: 'entity-api-request-quick-edit',
  imports: [NumberPipe, TextPipe],
  templateUrl: './api-request-quick-edit.html',
  styleUrl: './api-request-quick-edit.scss',
})
export class ApiRequestQuickEdit {
  readonly apiRequest = input.required<ApiRequest>();
  /** Only what was changed. */
  readonly saved = output<Partial<ApiRequest>>();

  private readonly start = computed(() => ({
    method: this.apiRequest().method ?? '',
    path: this.apiRequest().path ?? '',
    statusCode: this.apiRequest().statusCode ?? null,
    milliseconds: this.apiRequest().milliseconds ?? null,
    problem: this.apiRequest().problem ?? '',
    at: (this.apiRequest().at ?? '').slice(0, 10),
  }));
  protected readonly draft = linkedSignal<Record<string, unknown>>(() => ({
    ...this.start(),
  }));
  protected readonly changed = computed(() => {
    const start: Record<string, unknown> = this.start();
    return Object.keys(start).filter((key) => this.draft()[key] !== start[key]);
  });
  protected readonly API_REQUEST_METHOD_OPTIONS = API_REQUEST_METHOD_OPTIONS;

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
      method: draft['method'] as ApiRequest['method'],
      path: String(draft['path']),
      statusCode: Number(draft['statusCode']),
      milliseconds: Number(draft['milliseconds']),
      problem: String(draft['problem']),
      at: String(draft['at']),
    };
    const changed = this.changed();
    this.saved.emit(
      Object.fromEntries(
        Object.entries(all).filter(([key]) => changed.includes(key)),
      ),
    );
  }
}
