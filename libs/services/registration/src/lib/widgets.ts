// Written by `npm run libraries` from the plan. Changes are overwritten.
import { WidgetLoads } from '@marketplace/core/areas/util';

export const loads: WidgetLoads = {
  'overview/open-service-offers': () =>
    import('@marketplace/services/overview/widget-open-service-offers').then(
      (m) => m.OpenServiceOffersWidget,
    ),
  'finance/monthly-cost': () =>
    import('@marketplace/services/finance/widget-monthly-cost').then(
      (m) => m.MonthlyCostWidget,
    ),
  'finance/affordable-price': () =>
    import('@marketplace/services/finance/widget-affordable-price').then(
      (m) => m.AffordablePriceWidget,
    ),
  'insurance/insurance-offer': () =>
    import('@marketplace/services/insurance/widget-insurance-offer').then(
      (m) => m.InsuranceOfferWidget,
    ),
  'inspections/inspection-offer': () =>
    import('@marketplace/services/inspections/widget-inspection-offer').then(
      (m) => m.InspectionOfferWidget,
    ),
  'transport/transport-estimate': () =>
    import('@marketplace/services/transport/widget-transport-estimate').then(
      (m) => m.TransportEstimateWidget,
    ),
  'valuation/valuation-teaser': () =>
    import('@marketplace/services/valuation/widget-valuation-teaser').then(
      (m) => m.ValuationTeaserWidget,
    ),
  'paperwork/paperwork-checklist': () =>
    import('@marketplace/services/paperwork/widget-paperwork-checklist').then(
      (m) => m.PaperworkChecklistWidget,
    ),
  'rentals/rental-price': () =>
    import('@marketplace/services/rentals/widget-rental-price').then(
      (m) => m.RentalPriceWidget,
    ),
};
