import { ContentBlock } from '@marketplace/core/editor/util';
import { Picture } from '@marketplace/core/media/util';
import { ArticleWords } from '@marketplace/entities/article/model';
import { ArticleIssue } from './article-issue';

/** Smaller than this gets blurred on a wide screen. */
const WIDE_ENOUGH = 800;
/** Names cameras and phones give, instead of saying what is there. */
const FILE_NAME =
  /^(img|dsc|image|photo|screenshot)?[\s_-]*\d*\.?(jpe?g|png|webp|svg)?$/i;

/** Pictures that somebody can't see, or that nobody described. */
export function checkPictures({
  picture,
  body,
}: Pick<ArticleWords, 'picture' | 'body'>): readonly ArticleIssue[] {
  return [
    ...(picture
      ? checkPicture(picture, 'cover')
      : [
          {
            id: 'cover',
            weight: 'should',
            about: 'pictures',
            message: 'It has no picture for cards and for sharing',
          } as const,
        ]),
    ...body.flatMap((block) =>
      picturesOf(block).flatMap((one, index) =>
        checkPicture(one, `${block.id}:${index}`, block),
      ),
    ),
  ];
}

function checkPicture(
  { alt, width }: Picture,
  name: string,
  block?: ContentBlock,
): readonly ArticleIssue[] {
  const issue = (kind: string, message: string): ArticleIssue => ({
    id: `picture-${kind}:${name}`,
    weight: 'should',
    about: 'pictures',
    message,
    ...(block && { block: block.id }),
  });
  const isWide = !block || (block.kind === 'picture' && block.width !== 'text');
  return [
    ...(FILE_NAME.test(alt.trim())
      ? [issue('words', 'This picture has no description')]
      : []),
    ...(isWide && width < WIDE_ENOUGH
      ? [issue('small', 'This picture is too small for its place')]
      : []),
  ];
}

function picturesOf(block: ContentBlock): readonly Picture[] {
  switch (block.kind) {
    case 'picture':
      return block.picture ? [block.picture] : [];
    case 'gallery':
      return block.pictures;
    case 'text':
      return block.text.lines.flatMap(({ picture }) => picture ?? []);
    default:
      return [];
  }
}
