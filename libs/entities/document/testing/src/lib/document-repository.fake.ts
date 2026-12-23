import {
  EnvironmentProviders,
  Service,
  makeEnvironmentProviders,
} from '@angular/core';
import { ApiError, ListRequest, Page } from '@marketplace/core/api/util';
import { DocumentRepository } from '@marketplace/entities/document/data-access';
import {
  Document,
  DocumentDraft,
  canDocumentBecome,
  selectDocuments,
} from '@marketplace/entities/document/model';
import { documentMother } from './document.mother';

/**
 * Keeps documents in memory and really lists, finds and changes them.
 * Tell it what there is with `setDocuments()`.
 */
@Service({ autoProvided: false })
export class DocumentRepositoryFake
  implements Pick<DocumentRepository, keyof DocumentRepository>
{
  private items: readonly Document[] = [];
  private problem: ApiError | undefined;
  private created = 0;

  setDocuments(items: readonly Document[]): void {
    this.items = items;
  }

  /** Everything it knows, to see what a test changed. */
  getDocuments(): readonly Document[] {
    return this.items;
  }

  /** From now on every call is refused, until called without a status. */
  refuse(status?: number, message = 'Refused on purpose'): void {
    this.problem =
      status === undefined ? undefined : new ApiError(status, message);
  }

  async list(request?: ListRequest): Promise<Page<Document>> {
    this.check();
    return selectDocuments(this.items, request);
  }

  async find(ids: readonly string[]): Promise<readonly Document[]> {
    this.check();
    return ids
      .map((id) => this.items.find((one) => one.id === id))
      .filter((one) => one !== undefined);
  }

  async get(id: string): Promise<Document> {
    this.check();
    const found = this.items.find((one) => one.id === id);
    if (!found) throw new ApiError(404, `There is no document ${id}`);
    return found;
  }

  /** What only the backend knows comes from the mother. */
  async create(draft: DocumentDraft): Promise<Document> {
    this.check();
    const id = `demo:new-${++this.created}`;
    const created = documentMother.build({ status: 'draft', ...draft, id });
    this.items = [created, ...this.items];
    return created;
  }

  async change(id: string, changes: Partial<DocumentDraft>): Promise<Document> {
    const before = await this.get(id);
    if (changes.status && !canDocumentBecome(before, changes.status)) {
      throw new ApiError(
        409,
        `${before.status} can't become ${changes.status}`,
      );
    }
    const after = { ...before, ...changes };
    this.items = this.items.map((one) => (one.id === id ? after : one));
    return after;
  }

  async remove(id: string): Promise<void> {
    await this.get(id);
    this.items = this.items.filter((one) => one.id !== id);
  }

  private check(): void {
    if (this.problem) throw this.problem;
  }
}

export function provideDocumentRepositoryFake(): EnvironmentProviders {
  return makeEnvironmentProviders([
    DocumentRepositoryFake,
    { provide: DocumentRepository, useExisting: DocumentRepositoryFake },
  ]);
}
