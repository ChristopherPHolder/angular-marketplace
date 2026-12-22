import { Component, inject, input, linkedSignal, output } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Button } from '@marketplace/design-system/button';
import { FormField } from '@marketplace/design-system/form-field';
import { Input } from '@marketplace/design-system/input';
import { UniqueIds } from '@marketplace/toolkit/ids';
import { Certificate, readCertificate } from '../certificate';

/** Certificate in the sell form. */
@Component({
  selector: 'field-certificate-form-input',
  imports: [Button, FormField, Input, TextPipe],
  templateUrl: './certificate-form-input.html',
  styles: `
    :host {
      display: grid;
      justify-items: start;
      gap: calc(var(--space) * 4);
    }
    fieldset {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(min(100%, 12em), 1fr));
      align-items: end;
      gap: calc(var(--space) * 3);
      inline-size: 100%;
      min-inline-size: 0;
      margin: 0;
      padding: 0;
      border: 0;
    }
    legend {
      padding: 0;
      font-weight: 600;
    }
  `,
})
export class CertificateFormInput {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<readonly Certificate[] | undefined, unknown>(
    undefined,
    { transform: readCertificate },
  );
  readonly valueChange = output<readonly Certificate[] | undefined>();

  protected readonly listId = inject(UniqueIds).next('field-certificate');
  /** Also the ones that have no name yet, which don't count until then. */
  protected readonly drafts = linkedSignal<
    readonly Certificate[] | undefined,
    readonly Certificate[]
  >({
    source: this.value,
    computation: (value, previous) =>
      previous &&
      JSON.stringify(readCertificate(previous.value)) === JSON.stringify(value)
        ? previous.value
        : (value ?? []),
  });

  protected add(): void {
    this.drafts.update((drafts) => [...drafts, { name: '' }]);
  }

  protected change(index: number, changes: Partial<Certificate>): void {
    this.set(
      this.drafts().map((draft, at) =>
        at === index ? { ...draft, ...changes } : draft,
      ),
    );
  }

  protected remove(index: number): void {
    this.set(this.drafts().filter((_, at) => at !== index));
  }

  private set(drafts: readonly Certificate[]): void {
    this.drafts.set(drafts);
    this.valueChange.emit(readCertificate(drafts));
  }
}
