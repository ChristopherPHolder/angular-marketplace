// Written by `npm run libraries` from the plan. Changes are overwritten.
import { AreaRegistration } from '@marketplace/core/areas/util';
import { discoveryArea } from '@marketplace/discovery/registration';
import { searchArea } from '@marketplace/search/registration';
import { listingArea } from '@marketplace/listing/registration';
import { purchaseArea } from '@marketplace/purchase/registration';
import { ordersArea } from '@marketplace/orders/registration';
import { sellingArea } from '@marketplace/selling/registration';
import { insightsArea } from '@marketplace/insights/registration';
import { servicesArea } from '@marketplace/services/registration';
import { accountArea } from '@marketplace/account/registration';
import { blocksArea } from '@marketplace/blocks/registration';
import { productArea } from '@marketplace/product/registration';
import { contentArea } from '@marketplace/content/registration';
import { companySiteArea } from '@marketplace/company-site/registration';
import { automationArea } from '@marketplace/automation/registration';
import { venuesArea } from '@marketplace/venues/registration';
import { studioArea } from '@marketplace/studio/registration';
import { analyticsArea } from '@marketplace/analytics/registration';
import { operationsArea } from '@marketplace/operations/registration';

/** Every part of the business. What it has is up to itself. */
export const areas: readonly AreaRegistration[] = [
  discoveryArea,
  searchArea,
  listingArea,
  purchaseArea,
  ordersArea,
  sellingArea,
  insightsArea,
  servicesArea,
  accountArea,
  blocksArea,
  productArea,
  contentArea,
  companySiteArea,
  automationArea,
  venuesArea,
  studioArea,
  analyticsArea,
  operationsArea,
];
