/** What somebody does next with an article: put it online, ask somebody, or take it back. */
export type PublishStep =
  | { readonly to: 'published' | 'review' | 'draft' | 'archived' }
  | { readonly to: 'scheduled'; readonly publishAt: string };
