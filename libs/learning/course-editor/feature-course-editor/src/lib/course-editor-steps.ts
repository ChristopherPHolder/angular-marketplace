import { FormStep } from '@marketplace/core/forms/util';
import { COURSE_LEVEL_OPTIONS } from '@marketplace/entities/course/model';

/** What “Course editor” asks. */
export const STEPS: readonly FormStep[] = [
  {
    name: 'Course editor',
    schema: {
      fields: [
        { name: 'title', label: 'Title', type: 'text', required: true },
        { name: 'summary', label: 'About', type: 'long-text', required: true },
        {
          name: 'level',
          label: 'Level',
          type: 'choice',
          required: true,
          options: [...COURSE_LEVEL_OPTIONS],
        },
        {
          name: 'price',
          label: 'Price',
          type: 'number',
          required: true,
          min: 0,
        },
      ],
    },
  },
];
