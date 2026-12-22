import { storyOf } from '@marketplace/company-site/parts/util';

/** How the start page of the company is arranged until a market arranges it. */
export const COMPANY_HOME = storyOf({
  opening: {
    links: [
      { label: 'Who we are', path: 'company-site/about' },
      { label: 'Work here', path: 'company-site/careers' },
    ],
  },
  main: ['home/what-we-do', 'home/company-in-numbers'],
});
