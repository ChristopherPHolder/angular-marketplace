import { Pipe, PipeTransform } from '@angular/core';
import {
  ApprovalRule,
  approvalRuleTitle,
} from '@marketplace/entities/approval-rule/model';

/** What it is called: `{{ approvalRule | approvalRuleTitle }}`. Nothing while there is none. */
@Pipe({ name: 'approvalRuleTitle' })
export class ApprovalRuleTitlePipe implements PipeTransform {
  transform(approvalRule: ApprovalRule | null | undefined): string {
    return approvalRule ? approvalRuleTitle(approvalRule) : '';
  }
}
