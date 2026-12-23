// Written by `npm run libraries` from the plan. Changes are overwritten.
import { WidgetLoads } from '@marketplace/core/areas/util';

export const loads: WidgetLoads = {
  'home/my-projects': () =>
    import('@marketplace/projects/home/widget-my-projects').then(
      (m) => m.MyProjectsWidget,
    ),
  'home/at-risk': () =>
    import('@marketplace/projects/home/widget-at-risk').then(
      (m) => m.AtRiskWidget,
    ),
  'home/due-this-week': () =>
    import('@marketplace/projects/home/widget-due-this-week').then(
      (m) => m.DueThisWeekWidget,
    ),
  'boards/in-progress': () =>
    import('@marketplace/projects/boards/widget-in-progress').then(
      (m) => m.InProgressWidget,
    ),
  'boards/blocked-cards': () =>
    import('@marketplace/projects/boards/widget-blocked-cards').then(
      (m) => m.BlockedCardsWidget,
    ),
  'boards/cycle-time': () =>
    import('@marketplace/projects/boards/widget-cycle-time').then(
      (m) => m.CycleTimeWidget,
    ),
  'milestones/next-milestone': () =>
    import('@marketplace/projects/milestones/widget-next-milestone').then(
      (m) => m.NextMilestoneWidget,
    ),
  'milestones/slipping': () =>
    import('@marketplace/projects/milestones/widget-slipping').then(
      (m) => m.SlippingWidget,
    ),
  'milestones/completed': () =>
    import('@marketplace/projects/milestones/widget-completed').then(
      (m) => m.CompletedWidget,
    ),
  'resources/overbooked': () =>
    import('@marketplace/projects/resources/widget-overbooked').then(
      (m) => m.OverbookedWidget,
    ),
  'resources/free-capacity': () =>
    import('@marketplace/projects/resources/widget-free-capacity').then(
      (m) => m.FreeCapacityWidget,
    ),
  'resources/upcoming-leave': () =>
    import('@marketplace/projects/resources/widget-upcoming-leave').then(
      (m) => m.UpcomingLeaveWidget,
    ),
  'time-on-projects/unlogged-days': () =>
    import('@marketplace/projects/time-on-projects/widget-unlogged-days').then(
      (m) => m.UnloggedDaysWidget,
    ),
  'time-on-projects/budget-of-hours': () =>
    import(
      '@marketplace/projects/time-on-projects/widget-budget-of-hours'
    ).then((m) => m.BudgetOfHoursWidget),
  'time-on-projects/top-projects': () =>
    import('@marketplace/projects/time-on-projects/widget-top-projects').then(
      (m) => m.TopProjectsWidget,
    ),
  'risks/high-risks': () =>
    import('@marketplace/projects/risks/widget-high-risks').then(
      (m) => m.HighRisksWidget,
    ),
  'risks/overdue-actions': () =>
    import('@marketplace/projects/risks/widget-overdue-actions').then(
      (m) => m.OverdueActionsWidget,
    ),
  'risks/new-risks': () =>
    import('@marketplace/projects/risks/widget-new-risks').then(
      (m) => m.NewRisksWidget,
    ),
  'change-requests/waiting-decision': () =>
    import(
      '@marketplace/projects/change-requests/widget-waiting-decision'
    ).then((m) => m.WaitingDecisionWidget),
  'change-requests/cost-added': () =>
    import('@marketplace/projects/change-requests/widget-cost-added').then(
      (m) => m.CostAddedWidget,
    ),
  'change-requests/time-added': () =>
    import('@marketplace/projects/change-requests/widget-time-added').then(
      (m) => m.TimeAddedWidget,
    ),
  'project-budgets/over-budget': () =>
    import('@marketplace/projects/project-budgets/widget-over-budget').then(
      (m) => m.OverBudgetWidget,
    ),
  'project-budgets/remaining': () =>
    import('@marketplace/projects/project-budgets/widget-remaining').then(
      (m) => m.RemainingWidget,
    ),
  'project-budgets/commitments': () =>
    import('@marketplace/projects/project-budgets/widget-commitments').then(
      (m) => m.CommitmentsWidget,
    ),
  'meetings/next-meeting': () =>
    import('@marketplace/projects/meetings/widget-next-meeting').then(
      (m) => m.NextMeetingWidget,
    ),
  'meetings/open-actions': () =>
    import('@marketplace/projects/meetings/widget-open-actions').then(
      (m) => m.OpenActionsWidget,
    ),
  'meetings/missing-minutes': () =>
    import('@marketplace/projects/meetings/widget-missing-minutes').then(
      (m) => m.MissingMinutesWidget,
    ),
  'templates/popular-template': () =>
    import('@marketplace/projects/templates/widget-popular-template').then(
      (m) => m.PopularTemplateWidget,
    ),
  'templates/average-duration': () =>
    import('@marketplace/projects/templates/widget-average-duration').then(
      (m) => m.AverageDurationWidget,
    ),
  'templates/checklists': () =>
    import('@marketplace/projects/templates/widget-checklists').then(
      (m) => m.ChecklistsWidget,
    ),
  'vendors-on-projects/deliverables-due': () =>
    import(
      '@marketplace/projects/vendors-on-projects/widget-deliverables-due'
    ).then((m) => m.DeliverablesDueWidget),
  'vendors-on-projects/unpaid-work': () =>
    import('@marketplace/projects/vendors-on-projects/widget-unpaid-work').then(
      (m) => m.UnpaidWorkWidget,
    ),
  'vendors-on-projects/vendor-rating': () =>
    import(
      '@marketplace/projects/vendors-on-projects/widget-vendor-rating'
    ).then((m) => m.VendorRatingWidget),
  'lessons/recent-lessons': () =>
    import('@marketplace/projects/lessons/widget-recent-lessons').then(
      (m) => m.RecentLessonsWidget,
    ),
  'lessons/themes': () =>
    import('@marketplace/projects/lessons/widget-themes').then(
      (m) => m.ThemesWidget,
    ),
  'lessons/unreviewed': () =>
    import('@marketplace/projects/lessons/widget-unreviewed').then(
      (m) => m.UnreviewedWidget,
    ),
};
