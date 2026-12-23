// Written by `npm run libraries` from the plan. Changes are overwritten.
import { WidgetLoads } from '@marketplace/core/areas/util';

export const loads: WidgetLoads = {
  'home/covers-active': () =>
    import('@marketplace/insurance/home/widget-covers-active').then(
      (m) => m.CoversActiveWidget,
    ),
  'home/premium-today': () =>
    import('@marketplace/insurance/home/widget-premium-today').then(
      (m) => m.PremiumTodayWidget,
    ),
  'home/claims-open': () =>
    import('@marketplace/insurance/home/widget-claims-open').then(
      (m) => m.ClaimsOpenWidget,
    ),
  'products/best-seller': () =>
    import('@marketplace/insurance/products/widget-best-seller').then(
      (m) => m.BestSellerWidget,
    ),
  'products/loss-ratio': () =>
    import('@marketplace/insurance/products/widget-loss-ratio').then(
      (m) => m.LossRatioWidget,
    ),
  'products/attach-rate': () =>
    import('@marketplace/insurance/products/widget-attach-rate').then(
      (m) => m.AttachRateWidget,
    ),
  'quotes/quotes-open': () =>
    import('@marketplace/insurance/quotes/widget-quotes-open').then(
      (m) => m.QuotesOpenWidget,
    ),
  'quotes/conversion-today': () =>
    import('@marketplace/insurance/quotes/widget-conversion-today').then(
      (m) => m.ConversionTodayWidget,
    ),
  'quotes/referrals': () =>
    import('@marketplace/insurance/quotes/widget-referrals').then(
      (m) => m.ReferralsWidget,
    ),
  'underwriting/waiting-risks': () =>
    import('@marketplace/insurance/underwriting/widget-waiting-risks').then(
      (m) => m.WaitingRisksWidget,
    ),
  'underwriting/decision-time': () =>
    import('@marketplace/insurance/underwriting/widget-decision-time').then(
      (m) => m.DecisionTimeWidget,
    ),
  'underwriting/declined-share': () =>
    import('@marketplace/insurance/underwriting/widget-declined-share').then(
      (m) => m.DeclinedShareWidget,
    ),
  'claims-handling/new-losses': () =>
    import('@marketplace/insurance/claims-handling/widget-new-losses').then(
      (m) => m.NewLossesWidget,
    ),
  'claims-handling/reserve-total': () =>
    import('@marketplace/insurance/claims-handling/widget-reserve-total').then(
      (m) => m.ReserveTotalWidget,
    ),
  'claims-handling/oldest-claim': () =>
    import('@marketplace/insurance/claims-handling/widget-oldest-claim').then(
      (m) => m.OldestClaimWidget,
    ),
  'assessors/assessments-due': () =>
    import('@marketplace/insurance/assessors/widget-assessments-due').then(
      (m) => m.AssessmentsDueWidget,
    ),
  'assessors/available-assessors': () =>
    import('@marketplace/insurance/assessors/widget-available-assessors').then(
      (m) => m.AvailableAssessorsWidget,
    ),
  'assessors/average-estimate': () =>
    import('@marketplace/insurance/assessors/widget-average-estimate').then(
      (m) => m.AverageEstimateWidget,
    ),
  'premiums/overdue-premiums': () =>
    import('@marketplace/insurance/premiums/widget-overdue-premiums').then(
      (m) => m.OverduePremiumsWidget,
    ),
  'premiums/collected-share': () =>
    import('@marketplace/insurance/premiums/widget-collected-share').then(
      (m) => m.CollectedShareWidget,
    ),
  'premiums/refunds-due': () =>
    import('@marketplace/insurance/premiums/widget-refunds-due').then(
      (m) => m.RefundsDueWidget,
    ),
  'renewals-desk/due-this-week': () =>
    import('@marketplace/insurance/renewals-desk/widget-due-this-week').then(
      (m) => m.DueThisWeekWidget,
    ),
  'renewals-desk/retention': () =>
    import('@marketplace/insurance/renewals-desk/widget-retention').then(
      (m) => m.RetentionWidget,
    ),
  'renewals-desk/price-complaints': () =>
    import('@marketplace/insurance/renewals-desk/widget-price-complaints').then(
      (m) => m.PriceComplaintsWidget,
    ),
  'insurer-partners/capacity-left': () =>
    import('@marketplace/insurance/insurer-partners/widget-capacity-left').then(
      (m) => m.CapacityLeftWidget,
    ),
  'insurer-partners/commission-due': () =>
    import(
      '@marketplace/insurance/insurer-partners/widget-commission-due'
    ).then((m) => m.CommissionDueWidget),
  'insurer-partners/contract-renewals': () =>
    import(
      '@marketplace/insurance/insurer-partners/widget-contract-renewals'
    ).then((m) => m.ContractRenewalsWidget),
  'fraud-screening/alerts-today': () =>
    import('@marketplace/insurance/fraud-screening/widget-alerts-today').then(
      (m) => m.AlertsTodayWidget,
    ),
  'fraud-screening/saved-amount': () =>
    import('@marketplace/insurance/fraud-screening/widget-saved-amount').then(
      (m) => m.SavedAmountWidget,
    ),
  'fraud-screening/linked-claims': () =>
    import('@marketplace/insurance/fraud-screening/widget-linked-claims').then(
      (m) => m.LinkedClaimsWidget,
    ),
  'certificates-of-cover/unsent-certificates': () =>
    import(
      '@marketplace/insurance/certificates-of-cover/widget-unsent-certificates'
    ).then((m) => m.UnsentCertificatesWidget),
  'certificates-of-cover/downloads': () =>
    import(
      '@marketplace/insurance/certificates-of-cover/widget-downloads'
    ).then((m) => m.DownloadsWidget),
  'certificates-of-cover/verification-checks': () =>
    import(
      '@marketplace/insurance/certificates-of-cover/widget-verification-checks'
    ).then((m) => m.VerificationChecksWidget),
  'reserves/reserve-change': () =>
    import('@marketplace/insurance/reserves/widget-reserve-change').then(
      (m) => m.ReserveChangeWidget,
    ),
  'reserves/shortfall-risk': () =>
    import('@marketplace/insurance/reserves/widget-shortfall-risk').then(
      (m) => m.ShortfallRiskWidget,
    ),
  'reserves/large-losses': () =>
    import('@marketplace/insurance/reserves/widget-large-losses').then(
      (m) => m.LargeLossesWidget,
    ),
};
