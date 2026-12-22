import { inject } from '@angular/core';
import { CanActivateFn, Router, Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { signedInGuard } from '@marketplace/core/session/data-access';
import { Session } from '@marketplace/core/session/util';
import { safeReturnUrl } from '@marketplace/toolkit/urls';

/** Whoever is in already goes on where they wanted to. */
const visitorsOnly: CanActivateFn = ({ queryParamMap }, { url }) => {
  if (!inject(Session).isSignedIn()) return true;
  const [, market] = url.split(/[/?#]/);
  return inject(Router).parseUrl(
    safeReturnUrl(queryParamMap.get('returnTo'), `/${market}`),
  );
};

/**
 * Getting in.
 * Every market has these pages.
 */
export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    title: 'Sign in',
    canActivate: [visitorsOnly],
    resolve: { page: pageLayout('account/access/sign-in') },
    loadComponent: async () =>
      (await import('@marketplace/account/access/feature-sign-in')).SignInPage,
  },
  {
    path: 'register',
    title: 'Create an account',
    canActivate: [visitorsOnly],
    resolve: { page: pageLayout('account/access/register') },
    loadComponent: async () =>
      (await import('@marketplace/account/access/feature-register'))
        .RegisterPage,
  },
  {
    path: 'reset-password',
    title: 'Reset your password',
    resolve: { page: pageLayout('account/access/reset-password') },
    loadComponent: async () =>
      (await import('@marketplace/account/access/feature-reset-password'))
        .ResetPasswordPage,
  },
  {
    path: 'sign-in-with-a-code',
    title: 'Sign in with a code',
    canActivate: [visitorsOnly],
    resolve: { page: pageLayout('account/access/sign-in-with-a-code') },
    loadComponent: async () =>
      (await import('@marketplace/account/access/feature-sign-in-with-a-code'))
        .SignInWithACodePage,
  },
  {
    path: 'confirm-identity',
    title: 'Is it still you?',
    canActivate: [signedInGuard],
    resolve: { page: pageLayout('account/access/confirm-identity') },
    loadComponent: async () =>
      (await import('@marketplace/account/access/feature-confirm-identity'))
        .ConfirmIdentityPage,
  },
  {
    path: 'choose-a-company',
    title: 'Who do you act for?',
    canActivate: [signedInGuard],
    resolve: { page: pageLayout('account/access/choose-a-company') },
    loadComponent: async () =>
      (await import('@marketplace/account/access/feature-choose-a-company'))
        .ChooseACompanyPage,
  },
];
