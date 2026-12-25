// Written by `npm run libraries` from the plan. Changes are overwritten.
import { AreaBlocks } from '@marketplace/core/areas/util';

export const blocks: AreaBlocks = {
  modules: [
    {
      name: 'company-site/home',
      label: 'Home',
      area: 'company-site',
      about: 'Tell the world who the company is.',
    },
    {
      name: 'company-site/about',
      label: 'About',
      area: 'company-site',
      about: 'Tell the world who the company is.',
      uses: ['company-site/home'],
    },
    {
      name: 'company-site/press',
      label: 'Press',
      area: 'company-site',
      about: 'Tell the world who the company is.',
      uses: ['company-site/home'],
    },
    {
      name: 'company-site/careers',
      label: 'Careers',
      area: 'company-site',
      about: 'Tell the world who the company is.',
      uses: ['company-site/home'],
    },
    {
      name: 'company-site/applications',
      label: 'Applications',
      area: 'company-site',
      about: 'Tell the world who the company is.',
      uses: ['company-site/careers', 'company-site/home'],
    },
    {
      name: 'company-site/investors',
      label: 'Investors',
      area: 'company-site',
      about: 'What owners of the company need to know.',
      uses: ['company-site/home'],
    },
    {
      name: 'company-site/responsibility',
      label: 'Responsibility',
      area: 'company-site',
      about: 'What the company does about its mark on the world.',
      uses: ['company-site/home'],
    },
    {
      name: 'company-site/product-tour',
      label: 'Product tour',
      area: 'company-site',
      about: 'Showing what the market can do.',
      uses: ['company-site/home'],
    },
    {
      name: 'company-site/pricing',
      label: 'Pricing',
      area: 'company-site',
      about: 'Tell the world who the company is.',
      uses: ['company-site/home'],
    },
    {
      name: 'company-site/customers-stories',
      label: 'Customers stories',
      area: 'company-site',
      about: 'What others did with the market.',
      uses: ['company-site/home'],
    },
    {
      name: 'company-site/partners',
      label: 'Partners',
      area: 'company-site',
      about: 'Companies that help you sell.',
      uses: ['company-site/home'],
    },
    {
      name: 'company-site/trust',
      label: 'Trust',
      area: 'company-site',
      about: 'How data and money are protected.',
      uses: ['company-site/home'],
    },
    {
      name: 'company-site/locations',
      label: 'Locations',
      area: 'company-site',
      about: 'Where to find the company.',
      uses: ['company-site/home'],
    },
    {
      name: 'company-site/contact',
      label: 'Contact',
      area: 'company-site',
      about: 'Tell the world who the company is.',
      uses: ['company-site/home'],
    },
  ],
  pages: [
    {
      name: 'company-site/home/company-home',
      label: 'Company home',
      module: 'company-site/home',
      path: 'company-site/home',
      kind: 'landing',
    },
    {
      name: 'company-site/about/about-us',
      label: 'About us',
      module: 'company-site/about',
      path: 'company-site/about',
      kind: 'landing',
    },
    {
      name: 'company-site/about/our-history',
      label: 'Our history',
      module: 'company-site/about',
      path: 'company-site/about/our-history',
      kind: 'landing',
    },
    {
      name: 'company-site/about/leadership',
      label: 'Leadership',
      module: 'company-site/about',
      path: 'company-site/about/leadership',
      kind: 'landing',
    },
    {
      name: 'company-site/press/press-room',
      label: 'Press room',
      module: 'company-site/press',
      path: 'company-site/press',
      kind: 'results',
    },
    {
      name: 'company-site/press/press-release',
      label: 'Press release',
      module: 'company-site/press',
      path: 'company-site/press/press-release',
      kind: 'details',
    },
    {
      name: 'company-site/press/press-pictures',
      label: 'Press pictures',
      module: 'company-site/press',
      path: 'company-site/press/press-pictures',
      kind: 'results',
    },
    {
      name: 'company-site/careers/open-jobs',
      label: 'Open jobs',
      module: 'company-site/careers',
      path: 'company-site/careers',
      kind: 'results',
    },
    {
      name: 'company-site/careers/job',
      label: 'Job',
      module: 'company-site/careers',
      path: 'company-site/careers/job',
      kind: 'details',
    },
    {
      name: 'company-site/careers/apply',
      label: 'Apply',
      module: 'company-site/careers',
      path: 'company-site/careers/apply',
      kind: 'checkout',
    },
    {
      name: 'company-site/careers/life-at-the-company',
      label: 'Life at the company',
      module: 'company-site/careers',
      path: 'company-site/careers/life-at-the-company',
      kind: 'landing',
    },
    {
      name: 'company-site/applications/applicants',
      label: 'Applicants',
      module: 'company-site/applications',
      path: 'company-site/applications',
      kind: 'results',
    },
    {
      name: 'company-site/applications/applicant',
      label: 'Applicant',
      module: 'company-site/applications',
      path: 'company-site/applications/applicant',
      kind: 'details',
    },
    {
      name: 'company-site/applications/hiring-board',
      label: 'Hiring board',
      module: 'company-site/applications',
      path: 'company-site/applications/hiring-board',
      kind: 'landing',
    },
    {
      name: 'company-site/applications/vacancies',
      label: 'Vacancies',
      module: 'company-site/applications',
      path: 'company-site/applications/vacancies',
      kind: 'results',
    },
    {
      name: 'company-site/applications/vacancy',
      label: 'Vacancy',
      module: 'company-site/applications',
      path: 'company-site/applications/vacancy',
      kind: 'checkout',
    },
    {
      name: 'company-site/investors/investors',
      label: 'Investors',
      module: 'company-site/investors',
      path: 'company-site/investors',
      kind: 'landing',
    },
    {
      name: 'company-site/investors/financial-reports',
      label: 'Financial reports',
      module: 'company-site/investors',
      path: 'company-site/investors/financial-reports',
      kind: 'results',
    },
    {
      name: 'company-site/investors/share-price',
      label: 'Share price',
      module: 'company-site/investors',
      path: 'company-site/investors/share-price',
      kind: 'landing',
    },
    {
      name: 'company-site/responsibility/responsibility',
      label: 'Responsibility',
      module: 'company-site/responsibility',
      path: 'company-site/responsibility',
      kind: 'landing',
    },
    {
      name: 'company-site/responsibility/footprint-calculator',
      label: 'Footprint calculator',
      module: 'company-site/responsibility',
      path: 'company-site/responsibility/footprint-calculator',
      kind: 'checkout',
    },
    {
      name: 'company-site/product-tour/product-tour',
      label: 'Product tour',
      module: 'company-site/product-tour',
      path: 'company-site/product-tour',
      kind: 'landing',
    },
    {
      name: 'company-site/product-tour/features',
      label: 'Features',
      module: 'company-site/product-tour',
      path: 'company-site/product-tour/features',
      kind: 'results',
    },
    {
      name: 'company-site/product-tour/feature',
      label: 'Feature',
      module: 'company-site/product-tour',
      path: 'company-site/product-tour/feature',
      about: 'articles',
      kind: 'details',
    },
    {
      name: 'company-site/pricing/pricing',
      label: 'Pricing',
      module: 'company-site/pricing',
      path: 'company-site/pricing',
      kind: 'landing',
    },
    {
      name: 'company-site/customers-stories/customer-stories',
      label: 'Customer stories',
      module: 'company-site/customers-stories',
      path: 'company-site/customers-stories',
      kind: 'results',
    },
    {
      name: 'company-site/customers-stories/customer-story',
      label: 'Customer story',
      module: 'company-site/customers-stories',
      path: 'company-site/customers-stories/customer-story',
      about: 'articles',
      kind: 'details',
    },
    {
      name: 'company-site/partners/find-a-partner',
      label: 'Find a partner',
      module: 'company-site/partners',
      path: 'company-site/partners',
      kind: 'results',
    },
    {
      name: 'company-site/partners/partner-profile',
      label: 'Partner profile',
      module: 'company-site/partners',
      path: 'company-site/partners/partner-profile',
      about: 'partners',
      kind: 'details',
    },
    {
      name: 'company-site/trust/trust-center',
      label: 'Trust center',
      module: 'company-site/trust',
      path: 'company-site/trust',
      kind: 'landing',
    },
    {
      name: 'company-site/trust/security-questions',
      label: 'Security questions',
      module: 'company-site/trust',
      path: 'company-site/trust/security-questions',
      kind: 'results',
    },
    {
      name: 'company-site/locations/offices',
      label: 'Offices',
      module: 'company-site/locations',
      path: 'company-site/locations',
      kind: 'results',
    },
    {
      name: 'company-site/locations/office',
      label: 'Office',
      module: 'company-site/locations',
      path: 'company-site/locations/office',
      about: 'stores',
      kind: 'details',
    },
    {
      name: 'company-site/contact/contact',
      label: 'Contact',
      module: 'company-site/contact',
      path: 'company-site/contact',
      kind: 'landing',
    },
    {
      name: 'company-site/contact/talk-to-sales',
      label: 'Talk to sales',
      module: 'company-site/contact',
      path: 'company-site/contact/talk-to-sales',
      kind: 'checkout',
    },
    {
      name: 'company-site/contact/book-a-demo',
      label: 'Book a demo',
      module: 'company-site/contact',
      path: 'company-site/contact/book-a-demo',
      kind: 'checkout',
    },
  ],
  widgets: [
    {
      name: 'company-site/home/opening',
      label: 'Opening',
      module: 'company-site/home',
      designs: ['name-in-large', 'picture-beside', 'picture-behind'],
    },
    {
      name: 'company-site/home/what-we-do',
      label: 'What we do',
      module: 'company-site/home',
    },
    {
      name: 'company-site/home/company-in-numbers',
      label: 'Company in numbers',
      module: 'company-site/home',
    },
    {
      name: 'company-site/home/ways-on',
      label: 'Ways on',
      module: 'company-site/home',
    },
    {
      name: 'company-site/about/principles',
      label: 'Principles',
      module: 'company-site/about',
    },
    {
      name: 'company-site/about/where-the-money-goes',
      label: 'Where the money goes',
      module: 'company-site/about',
    },
    {
      name: 'company-site/about/milestones',
      label: 'Milestones',
      module: 'company-site/about',
      designs: ['ruler', 'chronicle'],
    },
    {
      name: 'company-site/about/leadership-team',
      label: 'Leadership team',
      module: 'company-site/about',
    },
    {
      name: 'company-site/about/who-decides-what',
      label: 'Who decides what',
      module: 'company-site/about',
    },
    {
      name: 'company-site/press/latest-press-releases',
      label: 'Latest press releases',
      module: 'company-site/press',
    },
    {
      name: 'company-site/press/press-releases',
      label: 'Press releases',
      module: 'company-site/press',
    },
    {
      name: 'company-site/press/press-release-text',
      label: 'Press release text',
      module: 'company-site/press',
    },
    {
      name: 'company-site/press/press-pictures',
      label: 'Press pictures',
      module: 'company-site/press',
    },
    {
      name: 'company-site/press/press-contact',
      label: 'Press contact',
      module: 'company-site/press',
    },
    {
      name: 'company-site/careers/open-jobs',
      label: 'Open jobs',
      module: 'company-site/careers',
    },
    {
      name: 'company-site/careers/job-description',
      label: 'Job description',
      module: 'company-site/careers',
    },
    {
      name: 'company-site/careers/application-form',
      label: 'Application form',
      module: 'company-site/careers',
    },
    {
      name: 'company-site/careers/how-we-hire',
      label: 'How we hire',
      module: 'company-site/careers',
    },
    {
      name: 'company-site/careers/what-you-get',
      label: 'What you get',
      module: 'company-site/careers',
    },
    {
      name: 'company-site/careers/a-week-here',
      label: 'A week here',
      module: 'company-site/careers',
    },
    {
      name: 'company-site/careers/jobs-like-this',
      label: 'Jobs like this',
      module: 'company-site/careers',
    },
    {
      name: 'company-site/applications/new-applicants',
      label: 'New applicants',
      module: 'company-site/applications',
    },
    {
      name: 'company-site/investors/share-price',
      label: 'Share price',
      module: 'company-site/investors',
      like: 'blocks/numbers/chart-block',
    },
    {
      name: 'company-site/responsibility/climate-progress',
      label: 'Climate progress',
      module: 'company-site/responsibility',
    },
    {
      name: 'company-site/product-tour/feature-finder',
      label: 'Feature finder',
      module: 'company-site/product-tour',
    },
    {
      name: 'company-site/pricing/plans',
      label: 'Plans',
      module: 'company-site/pricing',
    },
    {
      name: 'company-site/customers-stories/story-of-the-week',
      label: 'Story of the week',
      module: 'company-site/customers-stories',
      like: 'records/explorer/record-spotlight',
    },
    {
      name: 'company-site/trust/service-status-now',
      label: 'Service status now',
      module: 'company-site/trust',
      like: 'blocks/text/checklist',
    },
    {
      name: 'company-site/contact/ways-to-reach-us',
      label: 'Ways to reach us',
      module: 'company-site/contact',
    },
    {
      name: 'company-site/contact/talk-to-sales',
      label: 'Talk to sales',
      module: 'company-site/contact',
    },
    {
      name: 'company-site/contact/book-a-demo',
      label: 'Book a demo',
      module: 'company-site/contact',
    },
  ],
  widgetSettings: {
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
      import(
        '@marketplace/company-site/about/widget-where-the-money-goes'
      ).then((m) => m.whereTheMoneyGoesSettings),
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
      import(
        '@marketplace/company-site/press/widget-latest-press-releases'
      ).then((m) => m.latestPressReleasesSettings),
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
      import(
        '@marketplace/company-site/applications/widget-new-applicants'
      ).then((m) => m.newApplicantsSettings),
    'company-site/responsibility/climate-progress': () =>
      import(
        '@marketplace/company-site/responsibility/widget-climate-progress'
      ).then((m) => m.climateProgressSettings),
    'company-site/product-tour/feature-finder': () =>
      import(
        '@marketplace/company-site/product-tour/widget-feature-finder'
      ).then((m) => m.featureFinderSettings),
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
  },
};
