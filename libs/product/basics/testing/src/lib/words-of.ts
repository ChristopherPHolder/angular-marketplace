/** What somebody reads there, with a space between one element and the next. */
export function wordsOf(element: Element): string {
  const words: string[] = [];
  const texts = document.createTreeWalker(element, NodeFilter.SHOW_TEXT);
  while (texts.nextNode()) words.push(texts.currentNode.nodeValue ?? '');
  return words.join(' ').replace(/\s+/g, ' ').trim();
}

export const wordsOfAll = (elements: readonly Element[]): readonly string[] =>
  elements.map(wordsOf);
