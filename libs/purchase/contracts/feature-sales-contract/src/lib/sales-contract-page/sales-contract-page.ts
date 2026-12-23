import {
  Component,
  ElementRef,
  computed,
  inject,
  viewChild,
} from '@angular/core';
import { ApiError } from '@marketplace/core/api/util';
import { DocumentPrinter } from '@marketplace/core/documents/data-access';
import { Contract } from '@marketplace/core/documents/ui';
import { LoadFailure } from '@marketplace/core/errors/ui';
import { Attempt } from '@marketplace/core/errors/util';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { injectRouteId } from '@marketplace/core/navigation/data-access';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Session } from '@marketplace/core/session/util';
import { Alert } from '@marketplace/design-system/alert';
import { Button } from '@marketplace/design-system/button';
import { Icon } from '@marketplace/design-system/icon';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { ContractsStore } from '@marketplace/purchase/contracts/data-access';
import {
  ContractAddition,
  ContractSignature,
  ContractState,
} from '@marketplace/purchase/contracts/ui';
import {
  MyContract,
  contractPaper,
  contractState,
} from '@marketplace/purchase/contracts/util';

/** What two people agreed on, to read, to sign below and to print. */
@Component({
  selector: 'purchase-sales-contract-page',
  imports: [
    Alert,
    Button,
    Contract,
    ContractAddition,
    ContractSignature,
    ContractState,
    Icon,
    LoadFailure,
    LoadingState,
    MarketLink,
    PageHeading,
    PageLayout,
    Slot,
    TextPipe,
  ],
  templateUrl: './sales-contract-page.html',
  styles: `
    .paper {
      overflow-x: auto;
    }
    .aside {
      display: grid;
      gap: calc(var(--space) * 5);
    }
    .buttons {
      display: grid;
      gap: calc(var(--space) * 3);
    }
    section {
      display: grid;
      gap: calc(var(--space) * 4);
      margin-block-start: calc(var(--space) * 8);
    }
    h2,
    p {
      margin: 0;
    }
    h2 {
      font: 600 1.25rem / 1.3 var(--font-heading);
    }
  `,
})
export class SalesContractPage {
  private readonly store = inject(ContractsStore);
  private readonly printer = inject(DocumentPrinter);
  private readonly texts = inject(Texts);
  private readonly sheet = viewChild('sheet', { read: ElementRef });

  protected readonly user = inject(Session).user;
  protected readonly id = injectRouteId();
  protected readonly contract = this.store.contract(this.id);
  private readonly found = computed(() =>
    this.contract.hasValue() ? this.contract.value() : undefined,
  );
  protected readonly paper = computed(() => {
    const contract = this.found();
    return contract && contractPaper(contract, this.texts);
  });
  protected readonly state = computed(() => {
    const contract = this.found();
    return contract && contractState(contract, contract.side);
  });
  /** The server knows best why something can’t be signed or changed any more. */
  protected readonly sending = new Attempt((error) =>
    error instanceof ApiError && error.status === 409
      ? error.message
      : 'That didn’t work. Try it again in a moment.',
  );

  constructor() {
    describePage(() => ({ title: 'Sales contract', isPrivate: true }));
  }

  protected sign(signature: Parameters<ContractsStore['sign']>[1]): void {
    void this.change((id) => this.store.sign(id, signature));
  }

  protected add(text: string): void {
    void this.change((id) => this.store.add(id, text));
  }

  protected print(): void {
    const sheet = this.sheet()?.nativeElement;
    const number = this.found()?.number ?? '';
    if (sheet) {
      this.printer.print(
        sheet,
        this.texts.text('Sales contract {number}', { number }),
      );
    }
  }

  private change(how: (id: string) => Promise<MyContract>): Promise<boolean> {
    return this.sending.run(async () =>
      this.contract.set(await how(this.id())),
    );
  }
}
