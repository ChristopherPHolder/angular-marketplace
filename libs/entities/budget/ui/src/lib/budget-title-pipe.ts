import { Pipe, PipeTransform } from '@angular/core';
import { Budget, budgetTitle } from '@marketplace/entities/budget/model';

/** What it is called: `{{ budget | budgetTitle }}`. Nothing while there is none. */
@Pipe({ name: 'budgetTitle' })
export class BudgetTitlePipe implements PipeTransform {
  transform(budget: Budget | null | undefined): string {
    return budget ? budgetTitle(budget) : '';
  }
}
