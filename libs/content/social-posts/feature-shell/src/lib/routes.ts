import { pagesOf } from '@marketplace/core/kinds/feature';
import { SocialPostsStore } from '@marketplace/content/social-posts/data-access';
import { ARTICLE_VIEWS } from '@marketplace/entities/article/ui';

/** What the market says on social networks. */
export const routes = pagesOf(
  {
    domain: 'content/social-posts',
    access: 'permission',
    store: SocialPostsStore,
    views: ARTICLE_VIEWS,
  },
  [
    {
      page: 'list',
      name: 'social-posts',
      title: 'Social posts',
      intro: 'Planned and published posts.',
    },
    {
      page: 'create',
      name: 'write-a-social-post',
      title: 'Write a social post',
      intro: 'One thought, one picture, one link.',
      submit: 'Save the post',
      done: 'Saved. It goes out when its time comes.',
    },
  ],
);
