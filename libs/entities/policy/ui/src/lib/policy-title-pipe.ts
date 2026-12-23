import { Pipe, PipeTransform } from '@angular/core';
import { Policy, policyTitle } from '@marketplace/entities/policy/model';

/** What it is called: `{{ policy | policyTitle }}`. Nothing while there is none. */
@Pipe({ name: 'policyTitle' })
export class PolicyTitlePipe implements PipeTransform {
  transform(policy: Policy | null | undefined): string {
    return policy ? policyTitle(policy) : '';
  }
}
