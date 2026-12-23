import { Pipe, PipeTransform } from '@angular/core';
import {
  BusinessRule,
  businessRuleTitle,
} from '@marketplace/entities/business-rule/model';

/** What it is called: `{{ businessRule | businessRuleTitle }}`. Nothing while there is none. */
@Pipe({ name: 'businessRuleTitle' })
export class BusinessRuleTitlePipe implements PipeTransform {
  transform(businessRule: BusinessRule | null | undefined): string {
    return businessRule ? businessRuleTitle(businessRule) : '';
  }
}
