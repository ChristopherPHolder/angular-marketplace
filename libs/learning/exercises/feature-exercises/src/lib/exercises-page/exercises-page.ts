import { Component, computed, inject } from '@angular/core';
import { AgentAccess } from '@marketplace/core/actions/ui';
import { LoadFailure } from '@marketplace/core/errors/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Skeleton } from '@marketplace/design-system/skeleton';
import { ExercisesStore } from '@marketplace/learning/exercises/data-access';
import { ExerciseSummary } from '@marketplace/learning/exercises/util';
import { MarketStore } from '@marketplace/core/configuration/util';

interface Day {
  readonly day: string;
  readonly isToday: boolean;
  readonly exercises: readonly ExerciseSummary[];
}

/**
 * What somebody has for their child, day by day. An agent makes the exercises:
 * there is no form to fill in, only what to say to it.
 */
@Component({
  selector: 'learning-exercises-page',
  imports: [
    AgentAccess,
    DatePipe,
    LoadFailure,
    MarketLink,
    PageHeading,
    PageLayout,
    Skeleton,
    Slot,
    TextPipe,
  ],
  templateUrl: './exercises-page.html',
  styleUrl: './exercises-page.scss',
  // An agent on another device made some in between.
  host: { '(document:visibilitychange)': 'lookAgain()' },
})
export class ExercisesPage {
  protected readonly all = inject(ExercisesStore).all();
  protected readonly market = inject(MarketStore).configuration;

  /** Today first, then what is coming, then what is over, the newest first. */
  protected readonly days = computed((): readonly Day[] => {
    const today = dayOf(new Date());
    const all = this.all.hasValue() ? this.all.value() : [];
    const days = [...new Set(all.map(({ day }) => day))].map((day) => ({
      day,
      isToday: day === today,
      exercises: all.filter((one) => one.day === day),
    }));
    const isOver = ({ day }: Day) => day < today;
    return [
      ...days.filter((day) => !isOver(day)),
      ...days.filter(isOver).reverse(),
    ];
  });

  constructor() {
    describePage(() => ({
      title: 'Exercises',
      description: 'Questions and small games for your child, day by day.',
      isPrivate: true,
    }));
  }

  protected lookAgain(): void {
    if (document.visibilityState === 'visible') this.all.reload();
  }
}

/** Where somebody is, and not in Greenwich. */
function dayOf(date: Date): string {
  const two = (part: number) => `${part}`.padStart(2, '0');
  return `${date.getFullYear()}-${two(date.getMonth() + 1)}-${two(date.getDate())}`;
}
