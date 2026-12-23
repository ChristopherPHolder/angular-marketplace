import { Pipe, PipeTransform } from '@angular/core';
import { Plan, planTitle } from '@marketplace/entities/plan/model';

/** What it is called: `{{ plan | planTitle }}`. Nothing while there is none. */
@Pipe({ name: 'planTitle' })
export class PlanTitlePipe implements PipeTransform {
  transform(chosenPlan: Plan | null | undefined): string {
    return chosenPlan ? planTitle(chosenPlan) : '';
  }
}
