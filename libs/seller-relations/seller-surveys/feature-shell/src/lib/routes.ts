import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * What sellers think, asked regularly.
 * Only for people with `seller-relations.seller-surveys.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('seller-relations/seller-surveys'),
      permissionGuard('seller-relations.seller-surveys.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Seller surveys',
        resolve: {
          page: pageLayout('seller-relations/seller-surveys/seller-surveys'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/seller-relations/seller-surveys/feature-seller-surveys'
            )
          ).SellerSurveysPage,
      },
      {
        path: 'seller-survey/:id',
        title: 'Seller survey',
        resolve: {
          page: pageLayout('seller-relations/seller-surveys/seller-survey'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/seller-relations/seller-surveys/feature-seller-survey'
            )
          ).SellerSurveyPage,
      },
      {
        path: 'ask-sellers',
        title: 'Ask sellers',
        resolve: {
          page: pageLayout('seller-relations/seller-surveys/ask-sellers'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/seller-relations/seller-surveys/feature-ask-sellers'
            )
          ).AskSellersPage,
      },
      {
        path: 'seller-sentiment',
        title: 'Seller sentiment',
        resolve: {
          page: pageLayout('seller-relations/seller-surveys/seller-sentiment'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/seller-relations/seller-surveys/feature-seller-sentiment'
            )
          ).SellerSentimentPage,
      },
      {
        path: 'answer-seller-ideas',
        title: 'Answer seller ideas',
        resolve: {
          page: pageLayout(
            'seller-relations/seller-surveys/answer-seller-ideas',
          ),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/seller-relations/seller-surveys/feature-answer-seller-ideas'
            )
          ).AnswerSellerIdeasPage,
      },
    ],
  },
];
