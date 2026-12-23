import { Pipe, PipeTransform } from '@angular/core';
import { Contract, contractTitle } from '@marketplace/entities/contract/model';

/** What it is called: `{{ contract | contractTitle }}`. Nothing while there is none. */
@Pipe({ name: 'contractTitle' })
export class ContractTitlePipe implements PipeTransform {
  transform(contract: Contract | null | undefined): string {
    return contract ? contractTitle(contract) : '';
  }
}
