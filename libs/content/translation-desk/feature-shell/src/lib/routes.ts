import { pagesOf } from '@marketplace/core/kinds/feature';
import { TranslationDeskStore } from '@marketplace/content/translation-desk/data-access';
import { ARTICLE_VIEWS } from '@marketplace/entities/article/ui';

/** The same text in every language of the market. */
export const routes = pagesOf(
  {
    domain: 'content/translation-desk',
    access: 'permission',
    store: TranslationDeskStore,
    views: ARTICLE_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'content-to-translate',
      title: 'Content to translate',
      intro: 'Published texts that are missing a language.',
      always: { status: 'published' },
    },
    {
      page: 'change',
      name: 'translate-side-by-side',
      title: 'Translate side by side',
      intro: 'The original on one side, your words on the other.',
      submit: 'Save the translation',
      done: 'Saved. Readers see it at once.',
    },
    {
      page: 'own-list',
      name: 'glossary',
      title: 'Glossary',
      intro: 'Words that must be translated the same way every time.',
      columns: [
        { name: 'term', label: 'Term', type: 'text' },
        { name: 'german', label: 'German', type: 'text' },
        { name: 'spanish', label: 'Spanish', type: 'text' },
        { name: 'note', label: 'Note', type: 'text' },
      ],
    },
  ],
);
