// Written by `npm run libraries` from the plan. Changes are overwritten.
import { WidgetLoads } from '@marketplace/core/areas/util';

export const loads: WidgetLoads = {
  'home/opening': () =>
    import('@marketplace/company-site/home/widget-opening').then(
      (m) => m.OpeningWidget,
    ),
  'home/what-we-do': () =>
    import('@marketplace/company-site/home/widget-what-we-do').then(
      (m) => m.WhatWeDoWidget,
    ),
  'home/company-in-numbers': () =>
    import('@marketplace/company-site/home/widget-company-in-numbers').then(
      (m) => m.CompanyInNumbersWidget,
    ),
  'home/ways-on': () =>
    import('@marketplace/company-site/home/widget-ways-on').then(
      (m) => m.WaysOnWidget,
    ),
  'about/principles': () =>
    import('@marketplace/company-site/about/widget-principles').then(
      (m) => m.PrinciplesWidget,
    ),
  'about/where-the-money-goes': () =>
    import('@marketplace/company-site/about/widget-where-the-money-goes').then(
      (m) => m.WhereTheMoneyGoesWidget,
    ),
  'about/milestones': () =>
    import('@marketplace/company-site/about/widget-milestones').then(
      (m) => m.MilestonesWidget,
    ),
  'about/leadership-team': () =>
    import('@marketplace/company-site/about/widget-leadership-team').then(
      (m) => m.LeadershipTeamWidget,
    ),
  'about/who-decides-what': () =>
    import('@marketplace/company-site/about/widget-who-decides-what').then(
      (m) => m.WhoDecidesWhatWidget,
    ),
  'press/latest-press-releases': () =>
    import('@marketplace/company-site/press/widget-latest-press-releases').then(
      (m) => m.LatestPressReleasesWidget,
    ),
  'press/press-releases': () =>
    import('@marketplace/company-site/press/widget-press-releases').then(
      (m) => m.PressReleasesWidget,
    ),
  'press/press-release-text': () =>
    import('@marketplace/company-site/press/widget-press-release-text').then(
      (m) => m.PressReleaseTextWidget,
    ),
  'press/press-pictures': () =>
    import('@marketplace/company-site/press/widget-press-pictures').then(
      (m) => m.PressPicturesWidget,
    ),
  'press/press-contact': () =>
    import('@marketplace/company-site/press/widget-press-contact').then(
      (m) => m.PressContactWidget,
    ),
  'careers/open-jobs': () =>
    import('@marketplace/company-site/careers/widget-open-jobs').then(
      (m) => m.OpenJobsWidget,
    ),
  'careers/job-description': () =>
    import('@marketplace/company-site/careers/widget-job-description').then(
      (m) => m.JobDescriptionWidget,
    ),
  'careers/application-form': () =>
    import('@marketplace/company-site/careers/widget-application-form').then(
      (m) => m.ApplicationFormWidget,
    ),
  'careers/how-we-hire': () =>
    import('@marketplace/company-site/careers/widget-how-we-hire').then(
      (m) => m.HowWeHireWidget,
    ),
  'careers/what-you-get': () =>
    import('@marketplace/company-site/careers/widget-what-you-get').then(
      (m) => m.WhatYouGetWidget,
    ),
  'careers/a-week-here': () =>
    import('@marketplace/company-site/careers/widget-a-week-here').then(
      (m) => m.AWeekHereWidget,
    ),
  'careers/jobs-like-this': () =>
    import('@marketplace/company-site/careers/widget-jobs-like-this').then(
      (m) => m.JobsLikeThisWidget,
    ),
  'applications/new-applicants': () =>
    import('@marketplace/company-site/applications/widget-new-applicants').then(
      (m) => m.NewApplicantsWidget,
    ),
  'investors/share-price': () =>
    import('@marketplace/company-site/investors/widget-share-price').then(
      (m) => m.SharePriceWidget,
    ),
  'responsibility/climate-progress': () =>
    import(
      '@marketplace/company-site/responsibility/widget-climate-progress'
    ).then((m) => m.ClimateProgressWidget),
  'product-tour/feature-finder': () =>
    import('@marketplace/company-site/product-tour/widget-feature-finder').then(
      (m) => m.FeatureFinderWidget,
    ),
  'pricing/plans': () =>
    import('@marketplace/company-site/pricing/widget-plans').then(
      (m) => m.PlansWidget,
    ),
  'customers-stories/story-of-the-week': () =>
    import(
      '@marketplace/company-site/customers-stories/widget-story-of-the-week'
    ).then((m) => m.StoryOfTheWeekWidget),
  'trust/service-status-now': () =>
    import('@marketplace/company-site/trust/widget-service-status-now').then(
      (m) => m.ServiceStatusNowWidget,
    ),
  'contact/ways-to-reach-us': () =>
    import('@marketplace/company-site/contact/widget-ways-to-reach-us').then(
      (m) => m.WaysToReachUsWidget,
    ),
  'contact/talk-to-sales': () =>
    import('@marketplace/company-site/contact/widget-talk-to-sales').then(
      (m) => m.TalkToSalesWidget,
    ),
  'contact/book-a-demo': () =>
    import('@marketplace/company-site/contact/widget-book-a-demo').then(
      (m) => m.BookADemoWidget,
    ),
};
