import { Service, inject } from '@angular/core';
import { KindStore } from '@marketplace/core/kinds/data-access';
import { Case, CaseDraft } from '@marketplace/entities/case/model';
import {
  CaseLoader,
  CaseRepository,
} from '@marketplace/entities/case/data-access';
import { HelpStore } from '@marketplace/communication/help/data-access';

/** When somebody needs a person. */
@Service()
export class CasesStore extends KindStore<Case, CaseDraft> {
  protected readonly domain = 'communication/cases';
  protected readonly loader = inject(CaseLoader);
  protected readonly repository = inject(CaseRepository);
  protected override readonly moves = ['solved', 'open'] as const;
  protected override readonly hears = ['case.answered'];
  protected override readonly leavesTracesIn = [inject(HelpStore)];
  protected override readonly tells = [
    {
      on: 'create',
      topic: 'case.opened',
      text: 'New case: {what}',
      value: 'subject',
    },
  ] as const;
}
