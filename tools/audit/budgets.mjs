/**
 * The most a step may need: milliseconds, and the layout shift as Lighthouse
 * counts it. A click inside the app has far less to do than a page load.
 */
export const BUDGETS = {
  phone: {
    load: { LCP: 4000, TBT: 600, CLS: 0.1 },
    click: { LCP: 2500, TBT: 600, CLS: 0.1 },
  },
  desktop: {
    load: { LCP: 2000, TBT: 300, CLS: 0.1 },
    click: { LCP: 1000, TBT: 300, CLS: 0.1 },
  },
};
