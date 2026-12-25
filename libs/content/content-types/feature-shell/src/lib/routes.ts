import { pagesOf } from '@marketplace/core/kinds/feature';
import { ContentTypesStore } from '@marketplace/content/content-types/data-access';
import { FORM_VIEWS } from '@marketplace/entities/form/ui';

/** What kinds of content there are, and what each asks for. */
export const routes = pagesOf(
  {
    domain: 'content/content-types',
    access: 'permission',
    store: ContentTypesStore,
    views: FORM_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'content-types',
      title: 'Content types',
      intro: 'The shapes content can take.',
    },
    {
      page: 'change',
      name: 'content-type-editor',
      title: 'Content type editor',
      intro: 'Fewer fields get filled in better.',
      submit: 'Save the content type',
      done: 'Saved. New content of this type asks for these fields.',
    },
  ],
);
