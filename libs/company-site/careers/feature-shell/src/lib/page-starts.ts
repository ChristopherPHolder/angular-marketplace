import { storyOf } from '@marketplace/company-site/parts/util';

const stacked = (...widgets: readonly string[]) =>
  widgets.map((widget) => ({
    arrange: 'stack' as const,
    widgets: [{ widget: `company-site/careers/${widget}` }],
  }));

/** What the company looks for, and what happens after somebody applied. */
export const OPEN_JOBS = storyOf({
  opening: {
    heading: 'Work on something people use every day',
    text: 'Every job says what it pays. Applying takes ten minutes, and everybody gets an answer.',
    links: [
      {
        label: 'What a week looks like',
        path: 'company-site/careers/life-at-the-company',
      },
    ],
  },
  main: ['careers/open-jobs', 'careers/how-we-hire'],
});

/** One job, the way to it, and others for whom it isn't the right one. */
export const JOB = {
  template: 'story',
  slots: { main: stacked('job-description', 'how-we-hire', 'jobs-like-this') },
};

export const APPLY = {
  template: 'story',
  slots: { main: stacked('application-form') },
};

export const LIFE_AT_THE_COMPANY = storyOf({
  opening: {
    heading: 'Look over our shoulders',
    text: 'What people at {company} do all day, and what they get for it.',
    links: [{ label: 'Open jobs', path: 'company-site/careers' }],
  },
  main: ['careers/a-week-here', 'careers/what-you-get'],
});
