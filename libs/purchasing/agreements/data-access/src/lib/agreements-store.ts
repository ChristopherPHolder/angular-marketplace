import {
  ResourceRef,
  Service,
  Signal,
  computed,
  inject,
  signal,
} from '@angular/core';
import { ListRequest, Page, reloadOn } from '@marketplace/core/api/util';
import { NextStep } from '@marketplace/core/processes/util';
import {
  DocumentLoader,
  DocumentRepository,
} from '@marketplace/entities/document/data-access';
import {
  Document,
  DocumentDraft,
  DocumentStatus,
  nextDocumentStatuses,
} from '@marketplace/entities/document/model';
import { SupplierLoader } from '@marketplace/entities/supplier/data-access';
import { Supplier } from '@marketplace/entities/supplier/model';
import { SuppliersStore } from '@marketplace/purchasing/suppliers/data-access';

/** What can be done here. Others may do more elsewhere. */
const STEPS: readonly NextStep<DocumentStatus>[] = [
  { value: 'final', label: 'Make final' },
  { value: 'expired', label: 'Mark as expired' },
  { value: 'archived', label: 'Archive' },
];

/** Contracts with suppliers. */
@Service()
export class AgreementsStore {
  private readonly documentsLoader = inject(DocumentLoader);
  private readonly suppliersLoader = inject(SupplierLoader);
  private readonly repository = inject(DocumentRepository);
  private readonly suppliersStore = inject(SuppliersStore);
  private readonly version = signal(0);

  /** Documents, a page at a time. Loads again when something changed here, and nothing while there is no request. */
  list(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Document> | undefined> {
    const found = this.documentsLoader.list(request);
    return reloadOn(found, this.version);
  }

  one(id: () => string | undefined): ResourceRef<Document | undefined> {
    return this.documentsLoader.one(id);
  }

  /** How many there are, such as `count({ status: 'draft' })`. */
  count(
    filters: Readonly<Record<string, string>> = {},
  ): Signal<number | undefined> {
    const page = this.list(() => ({ filters, pageSize: 1 }));
    return computed(() => (page.hasValue() ? page.value()?.total : undefined));
  }

  /** What can be done with this one now. */
  steps(document: Document): readonly NextStep<DocumentStatus>[] {
    const next = nextDocumentStatuses(document);
    return STEPS.filter(({ value }) => next.includes(value));
  }

  async move(document: Document, status: DocumentStatus): Promise<Document> {
    const moved = await this.repository.change(document.id, { status });
    this.refresh();
    return moved;
  }

  async add(draft: DocumentDraft): Promise<Document> {
    const document = await this.repository.create(draft);
    this.refresh();
    return document;
  }

  async change(id: string, changes: Partial<DocumentDraft>): Promise<Document> {
    const document = await this.repository.change(id, changes);
    this.refresh();
    return document;
  }

  async remove(ids: Iterable<string>): Promise<void> {
    await Promise.all([...ids].map((id) => this.repository.remove(id)));
    this.refresh();
  }

  /** Lists that are open load again, also where this one leaves traces. */
  refresh(): void {
    this.version.update((version) => version + 1);
    this.suppliersStore.refresh();
  }

  suppliers(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Supplier> | undefined> {
    return this.suppliersLoader.list(request);
  }

  supplier(id: () => string | undefined): ResourceRef<Supplier | undefined> {
    return this.suppliersLoader.one(id);
  }
}
