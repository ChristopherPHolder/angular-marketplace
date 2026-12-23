// Written by `npm run libraries` from the plan. Changes are overwritten.
import { Routes } from '@angular/router';
import { moduleGuard } from '@marketplace/core/modules/data-access';

export const domains: Routes = [
  {
    path: 'home',
    canMatch: [moduleGuard('content/home')],
    data: { domainPermission: 'content.home.view' },
    loadChildren: () =>
      import('@marketplace/content/home/feature-shell').then((m) => m.routes),
  },
  {
    path: 'articles',
    canMatch: [moduleGuard('content/articles')],
    data: { domainPermission: 'content.articles.view' },
    loadChildren: () =>
      import('@marketplace/content/articles/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'page-builder',
    canMatch: [moduleGuard('content/page-builder')],
    data: { domainPermission: 'content.page-builder.view' },
    loadChildren: () =>
      import('@marketplace/content/page-builder/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'pages',
    canMatch: [moduleGuard('content/pages')],
    loadChildren: () =>
      import('@marketplace/content/pages/feature-shell').then((m) => m.routes),
  },
  {
    path: 'emails',
    canMatch: [moduleGuard('content/emails')],
    data: { domainPermission: 'content.emails.view' },
    loadChildren: () =>
      import('@marketplace/content/emails/feature-shell').then((m) => m.routes),
  },
  {
    path: 'forms',
    canMatch: [moduleGuard('content/forms')],
    data: { domainPermission: 'content.forms.view' },
    loadChildren: () =>
      import('@marketplace/content/forms/feature-shell').then((m) => m.routes),
  },
  {
    path: 'surveys',
    canMatch: [moduleGuard('content/surveys')],
    data: { domainPermission: 'content.surveys.view' },
    loadChildren: () =>
      import('@marketplace/content/surveys/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'media',
    canMatch: [moduleGuard('content/media')],
    data: { domainPermission: 'content.media.view' },
    loadChildren: () =>
      import('@marketplace/content/media/feature-shell').then((m) => m.routes),
  },
  {
    path: 'social-posts',
    canMatch: [moduleGuard('content/social-posts')],
    data: { domainPermission: 'content.social-posts.view' },
    loadChildren: () =>
      import('@marketplace/content/social-posts/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'calendar',
    canMatch: [moduleGuard('content/calendar')],
    data: { domainPermission: 'content.calendar.view' },
    loadChildren: () =>
      import('@marketplace/content/calendar/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'approvals',
    canMatch: [moduleGuard('content/approvals')],
    data: { domainPermission: 'content.approvals.view' },
    loadChildren: () =>
      import('@marketplace/content/approvals/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'translation-desk',
    canMatch: [moduleGuard('content/translation-desk')],
    data: { domainPermission: 'content.translation-desk.view' },
    loadChildren: () =>
      import('@marketplace/content/translation-desk/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'search-engines',
    canMatch: [moduleGuard('content/search-engines')],
    data: { domainPermission: 'content.search-engines.view' },
    loadChildren: () =>
      import('@marketplace/content/search-engines/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'content-types',
    canMatch: [moduleGuard('content/content-types')],
    data: { domainPermission: 'content.content-types.view' },
    loadChildren: () =>
      import('@marketplace/content/content-types/feature-shell').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'print',
    canMatch: [moduleGuard('content/print')],
    data: { domainPermission: 'content.print.view' },
    loadChildren: () =>
      import('@marketplace/content/print/feature-shell').then((m) => m.routes),
  },
];
