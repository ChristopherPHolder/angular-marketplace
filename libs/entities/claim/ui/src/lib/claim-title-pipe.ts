import { Pipe, PipeTransform } from '@angular/core';
import { Claim, claimTitle } from '@marketplace/entities/claim/model';

/** What it is called: `{{ claim | claimTitle }}`. Nothing while there is none. */
@Pipe({ name: 'claimTitle' })
export class ClaimTitlePipe implements PipeTransform {
  transform(claim: Claim | null | undefined): string {
    return claim ? claimTitle(claim) : '';
  }
}
