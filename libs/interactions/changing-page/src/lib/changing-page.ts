import { defineInteraction } from '@marketplace/core/interactions/util';

export const changingPage = defineInteraction({
  name: 'changing-page',
  choices: ['nothing', 'fade', 'slide', 'picture-grows-into-the-next-page'],
  standard: 'nothing',
});

export type ChangingPageChoice = (typeof changingPage.choices)[number];

/**
 * A name CSS accepts for any id. Everything unusual becomes its number, so two
 * ids never end up with the same name.
 */
export function pictureName(id: string): string {
  const safe = id.replace(
    /[^a-z\d-]/gi,
    (character) => `_${character.codePointAt(0)?.toString(16)}_`,
  );
  return `picture-${safe}`;
}
