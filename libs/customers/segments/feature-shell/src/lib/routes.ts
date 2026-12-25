import { pagesOf } from '@marketplace/core/kinds/feature';
import { SegmentsStore } from '@marketplace/customers/segments/data-access';
import { SEGMENT_VIEWS } from '@marketplace/entities/segment/ui';

/** Groups of customers. */
export const routes = pagesOf(
  {
    domain: 'customers/segments',
    access: 'permission',
    store: SegmentsStore,
    views: SEGMENT_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'segments',
      title: 'Segments',
      intro: 'Which groups there are, and how big each one is.',
    },
    {
      page: 'detail',
      name: 'segment',
      title: 'Segment',
    },
    {
      page: 'create',
      name: 'build-a-segment',
      title: 'Build a segment',
      intro: 'A name that says who is in it saves questions later.',
      submit: 'Save the segment',
      done: 'Saved. It fills itself from now on.',
    },
  ],
);
