import { ResourceRef, Service, inject } from '@angular/core';
import { Quote } from '@marketplace/entities/quote/model';
import { Listing } from '@marketplace/entities/listing/model';
import {
  OfferRequest,
  ServiceDesk,
} from '@marketplace/services/overview/data-access';
import { HandedIn, PaperworkFile } from '@marketplace/services/paperwork/util';

/** What the server keeps: the job is part of what somebody chose. */
export interface StoredFile {
  readonly choice: { readonly job: string };
  readonly handedIn: readonly HandedIn[];
}

/** Offices, forms and what they want to see. */
@Service()
export class PaperworkStore {
  private readonly desk = inject(ServiceDesk);
  private readonly request = inject(OfferRequest);

  listing(id: () => string | undefined): ResourceRef<Listing | undefined> {
    return this.desk.listing(id);
  }

  offer(id: () => string | undefined): ResourceRef<Quote | undefined> {
    return this.desk.offer(id);
  }

  file(id: () => string | undefined): ResourceRef<StoredFile | undefined> {
    return this.desk.file<StoredFile>(id);
  }

  /** Opens the offer when there is one. */
  ask(job: string, listingId?: string): Promise<void> {
    return this.request.open('paperwork', { job }, listingId);
  }

  /**
   * Only the name of the file goes to the server: a client keeps the file itself
   * where papers of people are safe.
   */
  handIn(offerId: string, paper: string, file: File): Promise<StoredFile> {
    return this.desk.send<StoredFile>(`files/${offerId}/papers`, {
      paper,
      file: file.name,
    });
  }
}

export function fileOf({ choice, handedIn }: StoredFile): PaperworkFile {
  return { job: choice.job, handedIn };
}
