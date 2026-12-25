import { toOptions } from '@marketplace/core/forms/util';
import { pagesOf } from '@marketplace/core/kinds/feature';
import { CourseEditorStore } from '@marketplace/learning/course-editor/data-access';
import { COURSE_VIEWS } from '@marketplace/entities/course/ui';

/** Writing courses for others. */
export const routes = pagesOf(
  {
    domain: 'learning/course-editor',
    access: 'permission',
    store: CourseEditorStore,
    views: COURSE_VIEWS,
  },
  [
    {
      page: 'change',
      name: 'course-editor',
      title: 'Course editor',
      intro: 'The title, the summary, the cover and who it is for.',
      submit: 'Save',
      done: 'The course is saved.',
    },
    {
      page: 'ask',
      name: 'lesson-editor',
      title: 'Lesson editor',
      intro: 'One idea for each lesson, short enough to finish.',
      submit: 'Save the lesson',
      done: 'The lesson is saved as a draft.',
      steps: [
        {
          name: 'Lesson',
          schema: {
            fields: [
              { name: 'title', label: 'Title', type: 'text', required: true },
              {
                name: 'minutesFinish',
                label: 'Minutes to finish',
                type: 'number',
                required: true,
                min: 1,
                max: 60,
              },
            ],
          },
        },
        {
          name: 'Content',
          schema: {
            fields: [
              {
                name: 'says',
                label: 'What it says',
                type: 'long-text',
                required: true,
              },
              {
                name: 'addressVideo',
                label: 'Address of a video',
                type: 'link',
              },
              {
                name: 'endsExercise',
                label: 'Ends with an exercise',
                type: 'yes-no',
              },
            ],
          },
        },
      ],
    },
    {
      page: 'ask',
      name: 'question-editor',
      title: 'Question editor',
      intro: 'A question with answers, and why the right one is right.',
      submit: 'Save the question',
      done: 'The question is saved.',
      steps: [
        {
          name: 'Question',
          schema: {
            fields: [
              {
                name: 'question',
                label: 'Question',
                type: 'long-text',
                required: true,
              },
              {
                name: 'kind',
                label: 'Kind',
                type: 'choice',
                required: true,
                options: toOptions([
                  'One answer',
                  'Several answers',
                  'Free text',
                ]),
              },
            ],
          },
        },
        {
          name: 'Answers',
          schema: {
            fields: [
              {
                name: 'answersOneEach',
                label: 'Answers, one for each line',
                type: 'long-text',
                required: true,
              },
              {
                name: 'rightOne',
                label: 'The right one',
                type: 'text',
                required: true,
              },
              { name: 'whyRight', label: 'Why it is right', type: 'long-text' },
            ],
          },
        },
      ],
    },
  ],
);
