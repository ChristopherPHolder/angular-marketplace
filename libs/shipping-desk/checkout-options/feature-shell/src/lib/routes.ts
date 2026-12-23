import { Routes } from '@angular/router';
import { pageLayout } from '@marketplace/core/layout/data-access';
import { moduleGuard } from '@marketplace/core/modules/data-access';
import { permissionGuard } from '@marketplace/core/permissions/data-access';

/**
 * Finds what the checkout options of a page show.
 * Only for people with `shipping-desk.checkout-options.view`. Where a market switched it off, these pages don’t exist.
 */
export const routes: Routes = [
  {
    path: '',
    canMatch: [
      moduleGuard('shipping-desk/checkout-options'),
      permissionGuard('shipping-desk.checkout-options.view'),
    ],
    children: [
      {
        path: '',
        pathMatch: 'full',
        title: 'Delivery options',
        resolve: {
          page: pageLayout('shipping-desk/checkout-options/delivery-options'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/shipping-desk/checkout-options/feature-delivery-options'
            )
          ).DeliveryOptionsPage,
      },
      {
        path: 'delivery-option/:id',
        title: 'Delivery option',
        resolve: {
          page: pageLayout('shipping-desk/checkout-options/delivery-option'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/shipping-desk/checkout-options/feature-delivery-option'
            )
          ).DeliveryOptionPage,
      },
      {
        path: 'create-a-delivery-option',
        title: 'Create a delivery option',
        resolve: {
          page: pageLayout(
            'shipping-desk/checkout-options/create-a-delivery-option',
          ),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/shipping-desk/checkout-options/feature-create-a-delivery-option'
            )
          ).CreateADeliveryOptionPage,
      },
      {
        path: 'option-uptake',
        title: 'Option uptake',
        resolve: {
          page: pageLayout('shipping-desk/checkout-options/option-uptake'),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/shipping-desk/checkout-options/feature-option-uptake'
            )
          ).OptionUptakePage,
      },
      {
        path: 'order-options-at-checkout',
        title: 'Order options at checkout',
        resolve: {
          page: pageLayout(
            'shipping-desk/checkout-options/order-options-at-checkout',
          ),
        },
        loadComponent: async () =>
          (
            await import(
              '@marketplace/shipping-desk/checkout-options/feature-order-options-at-checkout'
            )
          ).OrderOptionsAtCheckoutPage,
      },
    ],
  },
];
