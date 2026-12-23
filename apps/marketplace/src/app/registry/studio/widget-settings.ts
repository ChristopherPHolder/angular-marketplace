// Written by `npm run libraries` from the plan. Changes are overwritten.
import { WidgetSettings } from '@marketplace/core/widgets/util';

/** What can be chosen about each widget. */
export const widgetSettings: Readonly<
  Record<string, () => Promise<WidgetSettings>>
> = {
  'discovery/categories/breadcrumbs': () =>
    import('@marketplace/discovery/categories/widget-breadcrumbs').then(
      (m) => m.breadcrumbsSettings,
    ),
  'search/query/suggestions': () =>
    import('@marketplace/search/query/widget-suggestions').then(
      (m) => m.suggestionsSettings,
    ),
  'listing/details/gallery': () =>
    import('@marketplace/listing/details/widget-gallery').then(
      (m) => m.gallerySettings,
    ),
  'listing/details/description': () =>
    import('@marketplace/listing/details/widget-description').then(
      (m) => m.descriptionSettings,
    ),
  'listing/details/specifications': () =>
    import('@marketplace/listing/details/widget-specifications').then(
      (m) => m.specificationsSettings,
    ),
  'listing/details/documents': () =>
    import('@marketplace/listing/details/widget-documents').then(
      (m) => m.documentsSettings,
    ),
  'listing/media/360-view': () =>
    import('@marketplace/listing/media/widget-360-view').then(
      (m) => m.view360Settings,
    ),
  'listing/location/map': () =>
    import('@marketplace/listing/location/widget-map').then(
      (m) => m.mapSettings,
    ),
  'listing/location/distance': () =>
    import('@marketplace/listing/location/widget-distance').then(
      (m) => m.distanceSettings,
    ),
  'purchase/auctions/countdown': () =>
    import('@marketplace/purchase/auctions/widget-countdown').then(
      (m) => m.countdownSettings,
    ),
  'purchase/payments/deposit': () =>
    import('@marketplace/purchase/payments/widget-deposit').then(
      (m) => m.depositSettings,
    ),
  'purchase/contracts/contract-status': () =>
    import('@marketplace/purchase/contracts/widget-contract-status').then(
      (m) => m.contractStatusSettings,
    ),
  'services/overview/open-service-offers': () =>
    import('@marketplace/services/overview/widget-open-service-offers').then(
      (m) => m.openServiceOffersSettings,
    ),
  'services/finance/monthly-cost': () =>
    import('@marketplace/services/finance/widget-monthly-cost').then(
      (m) => m.monthlyCostSettings,
    ),
  'services/finance/affordable-price': () =>
    import('@marketplace/services/finance/widget-affordable-price').then(
      (m) => m.affordablePriceSettings,
    ),
  'services/insurance/insurance-offer': () =>
    import('@marketplace/services/insurance/widget-insurance-offer').then(
      (m) => m.insuranceOfferSettings,
    ),
  'services/inspections/inspection-offer': () =>
    import('@marketplace/services/inspections/widget-inspection-offer').then(
      (m) => m.inspectionOfferSettings,
    ),
  'services/transport/transport-estimate': () =>
    import('@marketplace/services/transport/widget-transport-estimate').then(
      (m) => m.transportEstimateSettings,
    ),
  'services/valuation/valuation-teaser': () =>
    import('@marketplace/services/valuation/widget-valuation-teaser').then(
      (m) => m.valuationTeaserSettings,
    ),
  'services/paperwork/paperwork-checklist': () =>
    import('@marketplace/services/paperwork/widget-paperwork-checklist').then(
      (m) => m.paperworkChecklistSettings,
    ),
  'services/rentals/rental-price': () =>
    import('@marketplace/services/rentals/widget-rental-price').then(
      (m) => m.rentalPriceSettings,
    ),
  'account/profile/profile-completeness': () =>
    import('@marketplace/account/profile/widget-profile-completeness').then(
      (m) => m.profileCompletenessSettings,
    ),
  'account/profile/account-menu': () =>
    import('@marketplace/account/profile/widget-account-menu').then(
      (m) => m.accountMenuSettings,
    ),
  'account/addresses/address-picker': () =>
    import('@marketplace/account/addresses/widget-address-picker').then(
      (m) => m.addressPickerSettings,
    ),
  'account/security/security-check': () =>
    import('@marketplace/account/security/widget-security-check').then(
      (m) => m.securityCheckSettings,
    ),
  'account/privacy/consent-banner': () =>
    import('@marketplace/account/privacy/widget-consent-banner').then(
      (m) => m.consentBannerSettings,
    ),
  'account/loyalty/points-balance': () =>
    import('@marketplace/account/loyalty/widget-points-balance').then(
      (m) => m.pointsBalanceSettings,
    ),
  'account/loyalty/reward-offer': () =>
    import('@marketplace/account/loyalty/widget-reward-offer').then(
      (m) => m.rewardOfferSettings,
    ),
  'blocks/showcases/lookbook': () =>
    import('@marketplace/blocks/showcases/widget-lookbook').then(
      (m) => m.lookbookSettings,
    ),
  'blocks/ads/interstitial': () =>
    import('@marketplace/blocks/ads/widget-interstitial').then(
      (m) => m.interstitialSettings,
    ),
  'blocks/social-proof/testimonials': () =>
    import('@marketplace/blocks/social-proof/widget-testimonials').then(
      (m) => m.testimonialsSettings,
    ),
  'blocks/text/quote': () =>
    import('@marketplace/blocks/text/widget-quote').then(
      (m) => m.quoteSettings,
    ),
  'blocks/text/steps': () =>
    import('@marketplace/blocks/text/widget-steps').then(
      (m) => m.stepsSettings,
    ),
  'blocks/notices/maintenance': () =>
    import('@marketplace/blocks/notices/widget-maintenance').then(
      (m) => m.maintenanceSettings,
    ),
  'product/facts/fact-table': () =>
    import('@marketplace/product/facts/widget-fact-table').then(
      (m) => m.factTableSettings,
    ),
  'product/facts/share-of-a-day': () =>
    import('@marketplace/product/facts/widget-share-of-a-day').then(
      (m) => m.shareOfADaySettings,
    ),
  'product/facts/amount-breakdown': () =>
    import('@marketplace/product/facts/widget-amount-breakdown').then(
      (m) => m.amountBreakdownSettings,
    ),
  'product/facts/headline-number': () =>
    import('@marketplace/product/facts/widget-headline-number').then(
      (m) => m.headlineNumberSettings,
    ),
  'product/labels/feature-tags': () =>
    import('@marketplace/product/labels/widget-feature-tags').then(
      (m) => m.featureTagsSettings,
    ),
  'product/labels/ingredient-list': () =>
    import('@marketplace/product/labels/widget-ingredient-list').then(
      (m) => m.ingredientListSettings,
    ),
  'product/labels/suited-for': () =>
    import('@marketplace/product/labels/widget-suited-for').then(
      (m) => m.suitedForSettings,
    ),
  'product/records/dated-log': () =>
    import('@marketplace/product/records/widget-dated-log').then(
      (m) => m.datedLogSettings,
    ),
  'product/records/entry-table': () =>
    import('@marketplace/product/records/widget-entry-table').then(
      (m) => m.entryTableSettings,
    ),
  'product/records/family-tree': () =>
    import('@marketplace/product/records/widget-family-tree').then(
      (m) => m.familyTreeSettings,
    ),
  'product/records/programme': () =>
    import('@marketplace/product/records/widget-programme').then(
      (m) => m.programmeSettings,
    ),
  'product/scales/class-label': () =>
    import('@marketplace/product/scales/widget-class-label').then(
      (m) => m.classLabelSettings,
    ),
  'product/scales/wear-meter': () =>
    import('@marketplace/product/scales/widget-wear-meter').then(
      (m) => m.wearMeterSettings,
    ),
  'product/scales/level': () =>
    import('@marketplace/product/scales/widget-level').then(
      (m) => m.levelSettings,
    ),
  'product/scales/suitable-range': () =>
    import('@marketplace/product/scales/widget-suitable-range').then(
      (m) => m.suitableRangeSettings,
    ),
  'product/scales/profile': () =>
    import('@marketplace/product/scales/widget-profile').then(
      (m) => m.profileSettings,
    ),
  'product/checklists/what-is-included': () =>
    import('@marketplace/product/checklists/widget-what-is-included').then(
      (m) => m.whatIsIncludedSettings,
    ),
  'product/checklists/requirements': () =>
    import('@marketplace/product/checklists/widget-requirements').then(
      (m) => m.requirementsSettings,
    ),
  'product/compatibility/fits-mine': () =>
    import('@marketplace/product/compatibility/widget-fits-mine').then(
      (m) => m.fitsMineSettings,
    ),
  'product/compatibility/space-check': () =>
    import('@marketplace/product/compatibility/widget-space-check').then(
      (m) => m.spaceCheckSettings,
    ),
  'product/compatibility/combination-check': () =>
    import('@marketplace/product/compatibility/widget-combination-check').then(
      (m) => m.combinationCheckSettings,
    ),
  'product/compatibility/code-lookup': () =>
    import('@marketplace/product/compatibility/widget-code-lookup').then(
      (m) => m.codeLookupSettings,
    ),
  'product/sizes/size-table': () =>
    import('@marketplace/product/sizes/widget-size-table').then(
      (m) => m.sizeTableSettings,
    ),
  'product/sizes/size-converter': () =>
    import('@marketplace/product/sizes/widget-size-converter').then(
      (m) => m.sizeConverterSettings,
    ),
  'product/sizes/size-finder': () =>
    import('@marketplace/product/sizes/widget-size-finder').then(
      (m) => m.sizeFinderSettings,
    ),
  'product/sizes/how-it-fits': () =>
    import('@marketplace/product/sizes/widget-how-it-fits').then(
      (m) => m.howItFitsSettings,
    ),
  'product/sizes/compare-with-mine': () =>
    import('@marketplace/product/sizes/widget-compare-with-mine').then(
      (m) => m.compareWithMineSettings,
    ),
  'product/calculators/running-costs': () =>
    import('@marketplace/product/calculators/widget-running-costs').then(
      (m) => m.runningCostsSettings,
    ),
  'product/calculators/quantity-needed': () =>
    import('@marketplace/product/calculators/widget-quantity-needed').then(
      (m) => m.quantityNeededSettings,
    ),
  'product/calculators/bulk-price': () =>
    import('@marketplace/product/calculators/widget-bulk-price').then(
      (m) => m.bulkPriceSettings,
    ),
  'product/calculators/return-on-investment': () =>
    import('@marketplace/product/calculators/widget-return-on-investment').then(
      (m) => m.returnOnInvestmentSettings,
    ),
  'product/calculators/range-by-conditions': () =>
    import('@marketplace/product/calculators/widget-range-by-conditions').then(
      (m) => m.rangeByConditionsSettings,
    ),
  'product/calculators/scaled-amounts': () =>
    import('@marketplace/product/calculators/widget-scaled-amounts').then(
      (m) => m.scaledAmountsSettings,
    ),
  'content/media/media-picker': () =>
    import('@marketplace/content/media/widget-media-picker').then(
      (m) => m.mediaPickerSettings,
    ),
  'company-site/home/opening': () =>
    import('@marketplace/company-site/home/widget-opening').then(
      (m) => m.openingSettings,
    ),
  'company-site/home/what-we-do': () =>
    import('@marketplace/company-site/home/widget-what-we-do').then(
      (m) => m.whatWeDoSettings,
    ),
  'company-site/home/company-in-numbers': () =>
    import('@marketplace/company-site/home/widget-company-in-numbers').then(
      (m) => m.companyInNumbersSettings,
    ),
  'company-site/home/ways-on': () =>
    import('@marketplace/company-site/home/widget-ways-on').then(
      (m) => m.waysOnSettings,
    ),
  'company-site/about/principles': () =>
    import('@marketplace/company-site/about/widget-principles').then(
      (m) => m.principlesSettings,
    ),
  'company-site/about/where-the-money-goes': () =>
    import('@marketplace/company-site/about/widget-where-the-money-goes').then(
      (m) => m.whereTheMoneyGoesSettings,
    ),
  'company-site/about/milestones': () =>
    import('@marketplace/company-site/about/widget-milestones').then(
      (m) => m.milestonesSettings,
    ),
  'company-site/about/leadership-team': () =>
    import('@marketplace/company-site/about/widget-leadership-team').then(
      (m) => m.leadershipTeamSettings,
    ),
  'company-site/about/who-decides-what': () =>
    import('@marketplace/company-site/about/widget-who-decides-what').then(
      (m) => m.whoDecidesWhatSettings,
    ),
  'company-site/press/latest-press-releases': () =>
    import('@marketplace/company-site/press/widget-latest-press-releases').then(
      (m) => m.latestPressReleasesSettings,
    ),
  'company-site/press/press-releases': () =>
    import('@marketplace/company-site/press/widget-press-releases').then(
      (m) => m.pressReleasesSettings,
    ),
  'company-site/press/press-release-text': () =>
    import('@marketplace/company-site/press/widget-press-release-text').then(
      (m) => m.pressReleaseTextSettings,
    ),
  'company-site/press/press-pictures': () =>
    import('@marketplace/company-site/press/widget-press-pictures').then(
      (m) => m.pressPicturesSettings,
    ),
  'company-site/press/press-contact': () =>
    import('@marketplace/company-site/press/widget-press-contact').then(
      (m) => m.pressContactSettings,
    ),
  'company-site/careers/open-jobs': () =>
    import('@marketplace/company-site/careers/widget-open-jobs').then(
      (m) => m.openJobsSettings,
    ),
  'company-site/careers/job-description': () =>
    import('@marketplace/company-site/careers/widget-job-description').then(
      (m) => m.jobDescriptionSettings,
    ),
  'company-site/careers/application-form': () =>
    import('@marketplace/company-site/careers/widget-application-form').then(
      (m) => m.applicationFormSettings,
    ),
  'company-site/careers/how-we-hire': () =>
    import('@marketplace/company-site/careers/widget-how-we-hire').then(
      (m) => m.howWeHireSettings,
    ),
  'company-site/careers/what-you-get': () =>
    import('@marketplace/company-site/careers/widget-what-you-get').then(
      (m) => m.whatYouGetSettings,
    ),
  'company-site/careers/a-week-here': () =>
    import('@marketplace/company-site/careers/widget-a-week-here').then(
      (m) => m.aWeekHereSettings,
    ),
  'company-site/careers/jobs-like-this': () =>
    import('@marketplace/company-site/careers/widget-jobs-like-this').then(
      (m) => m.jobsLikeThisSettings,
    ),
  'company-site/applications/new-applicants': () =>
    import('@marketplace/company-site/applications/widget-new-applicants').then(
      (m) => m.newApplicantsSettings,
    ),
  'company-site/pricing/plans': () =>
    import('@marketplace/company-site/pricing/widget-plans').then(
      (m) => m.plansSettings,
    ),
  'company-site/contact/ways-to-reach-us': () =>
    import('@marketplace/company-site/contact/widget-ways-to-reach-us').then(
      (m) => m.waysToReachUsSettings,
    ),
  'company-site/contact/talk-to-sales': () =>
    import('@marketplace/company-site/contact/widget-talk-to-sales').then(
      (m) => m.talkToSalesSettings,
    ),
  'company-site/contact/book-a-demo': () =>
    import('@marketplace/company-site/contact/widget-book-a-demo').then(
      (m) => m.bookADemoSettings,
    ),
  'venues/price-plans/places-left': () =>
    import('@marketplace/venues/price-plans/widget-places-left').then(
      (m) => m.placesLeftSettings,
    ),
  'studio/themes/theme-preview': () =>
    import('@marketplace/studio/themes/widget-theme-preview').then(
      (m) => m.themePreviewSettings,
    ),
  'studio/layouts/layout-preview': () =>
    import('@marketplace/studio/layouts/widget-layout-preview').then(
      (m) => m.layoutPreviewSettings,
    ),
  'studio/widget-library/widget-picker': () =>
    import('@marketplace/studio/widget-library/widget-widget-picker').then(
      (m) => m.widgetPickerSettings,
    ),
  'studio/modules/module-status': () =>
    import('@marketplace/studio/modules/widget-module-status').then(
      (m) => m.moduleStatusSettings,
    ),
  'operations/moderation/queue-size': () =>
    import('@marketplace/operations/moderation/widget-queue-size').then(
      (m) => m.queueSizeSettings,
    ),
  'operations/disputes/open-disputes': () =>
    import('@marketplace/operations/disputes/widget-open-disputes').then(
      (m) => m.openDisputesSettings,
    ),
  'operations/fraud/risk-score': () =>
    import('@marketplace/operations/fraud/widget-risk-score').then(
      (m) => m.riskScoreSettings,
    ),
};
