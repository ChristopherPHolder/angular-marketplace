// Written by `npm run libraries` from the plan. Changes are overwritten.
import { WidgetLoads } from '@marketplace/core/areas/util';

export const loads: WidgetLoads = {
  'home/breaching-soon': () =>
    import('@marketplace/helpdesk/home/widget-breaching-soon').then(
      (m) => m.BreachingSoonWidget,
    ),
  'home/unassigned': () =>
    import('@marketplace/helpdesk/home/widget-unassigned').then(
      (m) => m.UnassignedWidget,
    ),
  'home/my-queue': () =>
    import('@marketplace/helpdesk/home/widget-my-queue').then(
      (m) => m.MyQueueWidget,
    ),
  'queues/longest-wait': () =>
    import('@marketplace/helpdesk/queues/widget-longest-wait').then(
      (m) => m.LongestWaitWidget,
    ),
  'queues/agents-free': () =>
    import('@marketplace/helpdesk/queues/widget-agents-free').then(
      (m) => m.AgentsFreeWidget,
    ),
  'queues/overflow': () =>
    import('@marketplace/helpdesk/queues/widget-overflow').then(
      (m) => m.OverflowWidget,
    ),
  'agents/on-duty': () =>
    import('@marketplace/helpdesk/agents/widget-on-duty').then(
      (m) => m.OnDutyWidget,
    ),
  'agents/resolved-today': () =>
    import('@marketplace/helpdesk/agents/widget-resolved-today').then(
      (m) => m.ResolvedTodayWidget,
    ),
  'agents/skill-gaps': () =>
    import('@marketplace/helpdesk/agents/widget-skill-gaps').then(
      (m) => m.SkillGapsWidget,
    ),
  'sla/clock-running': () =>
    import('@marketplace/helpdesk/sla/widget-clock-running').then(
      (m) => m.ClockRunningWidget,
    ),
  'sla/attainment-today': () =>
    import('@marketplace/helpdesk/sla/widget-attainment-today').then(
      (m) => m.AttainmentTodayWidget,
    ),
  'sla/paused-clocks': () =>
    import('@marketplace/helpdesk/sla/widget-paused-clocks').then(
      (m) => m.PausedClocksWidget,
    ),
  'macros/suggested-reply': () =>
    import('@marketplace/helpdesk/macros/widget-suggested-reply').then(
      (m) => m.SuggestedReplyWidget,
    ),
  'macros/top-replies': () =>
    import('@marketplace/helpdesk/macros/widget-top-replies').then(
      (m) => m.TopRepliesWidget,
    ),
  'macros/stale-replies': () =>
    import('@marketplace/helpdesk/macros/widget-stale-replies').then(
      (m) => m.StaleRepliesWidget,
    ),
  'knowledge/top-searches': () =>
    import('@marketplace/helpdesk/knowledge/widget-top-searches').then(
      (m) => m.TopSearchesWidget,
    ),
  'knowledge/gaps-found': () =>
    import('@marketplace/helpdesk/knowledge/widget-gaps-found').then(
      (m) => m.GapsFoundWidget,
    ),
  'knowledge/due-for-review': () =>
    import('@marketplace/helpdesk/knowledge/widget-due-for-review').then(
      (m) => m.DueForReviewWidget,
    ),
  'calls/waiting-callers': () =>
    import('@marketplace/helpdesk/calls/widget-waiting-callers').then(
      (m) => m.WaitingCallersWidget,
    ),
  'calls/callback-due': () =>
    import('@marketplace/helpdesk/calls/widget-callback-due').then(
      (m) => m.CallbackDueWidget,
    ),
  'calls/average-talk': () =>
    import('@marketplace/helpdesk/calls/widget-average-talk').then(
      (m) => m.AverageTalkWidget,
    ),
  'live-chat/visitors-waiting': () =>
    import('@marketplace/helpdesk/live-chat/widget-visitors-waiting').then(
      (m) => m.VisitorsWaitingWidget,
    ),
  'live-chat/chats-active': () =>
    import('@marketplace/helpdesk/live-chat/widget-chats-active').then(
      (m) => m.ChatsActiveWidget,
    ),
  'live-chat/offline-messages': () =>
    import('@marketplace/helpdesk/live-chat/widget-offline-messages').then(
      (m) => m.OfflineMessagesWidget,
    ),
  'satisfaction/score-today': () =>
    import('@marketplace/helpdesk/satisfaction/widget-score-today').then(
      (m) => m.ScoreTodayWidget,
    ),
  'satisfaction/unhappy-customers': () =>
    import('@marketplace/helpdesk/satisfaction/widget-unhappy-customers').then(
      (m) => m.UnhappyCustomersWidget,
    ),
  'satisfaction/comment-themes': () =>
    import('@marketplace/helpdesk/satisfaction/widget-comment-themes').then(
      (m) => m.CommentThemesWidget,
    ),
  'escalations/open-escalations': () =>
    import('@marketplace/helpdesk/escalations/widget-open-escalations').then(
      (m) => m.OpenEscalationsWidget,
    ),
  'escalations/executive-cases': () =>
    import('@marketplace/helpdesk/escalations/widget-executive-cases').then(
      (m) => m.ExecutiveCasesWidget,
    ),
  'escalations/time-open': () =>
    import('@marketplace/helpdesk/escalations/widget-time-open').then(
      (m) => m.TimeOpenWidget,
    ),
  'problem-records/affected-customers': () =>
    import(
      '@marketplace/helpdesk/problem-records/widget-affected-customers'
    ).then((m) => m.AffectedCustomersWidget),
  'problem-records/workaround': () =>
    import('@marketplace/helpdesk/problem-records/widget-workaround').then(
      (m) => m.WorkaroundWidget,
    ),
  'problem-records/fix-status': () =>
    import('@marketplace/helpdesk/problem-records/widget-fix-status').then(
      (m) => m.FixStatusWidget,
    ),
  'desk-settings/broken-rules': () =>
    import('@marketplace/helpdesk/desk-settings/widget-broken-rules').then(
      (m) => m.BrokenRulesWidget,
    ),
  'desk-settings/unused-fields': () =>
    import('@marketplace/helpdesk/desk-settings/widget-unused-fields').then(
      (m) => m.UnusedFieldsWidget,
    ),
  'desk-settings/form-drop-off': () =>
    import('@marketplace/helpdesk/desk-settings/widget-form-drop-off').then(
      (m) => m.FormDropOffWidget,
    ),
};
