import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Questions answered while the customer waits.
 * Only for people with `helpdesk.live-chat.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('helpdesk/live-chat'),
      permissionGuard('helpdesk.live-chat.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Chat sessions',
        resolve: { page: pageLayout('helpdesk/live-chat/chat-sessions') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/helpdesk/live-chat/feature-chat-sessions'
            )
          ).ChatSessionsPage,
      },
      {
        path: 'chat-transcript/:id',
        title: 'Chat transcript',
        resolve: { page: pageLayout('helpdesk/live-chat/chat-transcript') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/helpdesk/live-chat/feature-chat-transcript'
            )
          ).ChatTranscriptPage,
      },
      {
        path: 'configure-chat-hours',
        title: 'Configure chat hours',
        resolve: {
          page: pageLayout('helpdesk/live-chat/configure-chat-hours'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/helpdesk/live-chat/feature-configure-chat-hours'
            )
          ).ConfigureChatHoursPage,
      },
      {
        path: 'chat-load',
        title: 'Chat load',
        resolve: { page: pageLayout('helpdesk/live-chat/chat-load') },
        loadComponent: async () =>
          (await import('@marketplace/helpdesk/live-chat/feature-chat-load'))
            .ChatLoadPage,
      },
      {
        path: 'write-a-greeting',
        title: 'Write a greeting',
        resolve: { page: pageLayout('helpdesk/live-chat/write-a-greeting') },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/helpdesk/live-chat/feature-write-a-greeting'
            )
          ).WriteAGreetingPage,
      },
    ],
  },
];
