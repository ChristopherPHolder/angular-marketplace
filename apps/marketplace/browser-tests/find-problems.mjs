/**
 * Runs in the page. Says which headings and controls somebody can't see whole:
 * cut off at a side, or under something else once they are scrolled to. And which
 * widgets have no width, because they are a size container in a row, or still show
 * although they have nothing to say.
 */
export function findProblems() {
  const problems = [];
  for (const element of document.querySelectorAll(
    'h1, h2, h3, a, button, input, select, textarea',
  )) {
    // Bars that stay in place need no scrolling, but the one before did.
    scrollTo({ top: 0, behavior: 'instant' });
    if (!isShown(element)) continue;
    // Smooth scrolling would still be on its way.
    element.scrollIntoView({ block: 'center', behavior: 'instant' });
    if (isInScroller(element)) continue;
    const cut = cutBy(element);
    if (cut) problems.push(`${nameOf(element)} is cut off by ${placeOf(cut)}`);
    const cover = coveredBy(element);
    if (cover) problems.push(`${nameOf(element)} is under ${placeOf(cover)}`);
  }
  for (const widget of document.querySelectorAll('core-widget-host > *')) {
    const isEmpty = !widget.textContent.trim() && !widget.querySelector('img');
    if (isEmpty || widget.hidden || !widget.checkVisibility()) continue;
    if (widget.getBoundingClientRect().width < 1)
      problems.push(`${widget.localName} has no width`);
  }
  for (const card of document.querySelectorAll('ds-card, core-kind-card')) {
    if (!card.textContent.trim() || !card.checkVisibility()) continue;
    if (card.getBoundingClientRect().width < 1)
      problems.push(`${placeOf(card)} has no width`);
  }
  // A style of its own wins over `hidden`.
  for (const nothing of document.querySelectorAll('core-widget-host [hidden]'))
    if (nothing.checkVisibility())
      problems.push(`${placeOf(nothing)} is hidden and still there`);
  return [...new Set(problems)];

  function isShown(element) {
    const { width, height, bottom } = element.getBoundingClientRect();
    return (
      width > 4 &&
      height > 4 &&
      // Links to skip something wait above the page until somebody needs them.
      bottom + scrollY > 0 &&
      !element.closest('[inert], [aria-hidden="true"]') &&
      !parentsOf(element).some(isOnlyRead) &&
      element.checkVisibility({
        opacityProperty: true,
        visibilityProperty: true,
      }) &&
      getComputedStyle(element).pointerEvents !== 'none'
    );
  }

  /** There for screen readers, in a pixel nobody sees. */
  function isOnlyRead(parent) {
    const { width, height } = parent.getBoundingClientRect();
    return (
      width <= 1 &&
      height <= 1 &&
      getComputedStyle(parent).overflow !== 'visible'
    );
  }

  /** What stands in a row that moves sideways may be cut off: that says there is more. */
  function isInScroller(element) {
    for (const parent of parentsOf(element)) {
      const { overflowX } = getComputedStyle(parent);
      if (
        ['auto', 'scroll'].includes(overflowX) &&
        parent.scrollWidth > parent.clientWidth + 1
      )
        return true;
    }
    return false;
  }

  function cutBy(element) {
    const range = document.createRange();
    range.selectNodeContents(element);
    const text = element.matches('h1, h2, h3')
      ? range.getBoundingClientRect()
      : element.getBoundingClientRect();
    if (text.left < -1 || text.right > innerWidth + 1) return document.body;
    return parentsOf(element).find((parent) => {
      const { overflowX, clipPath } = getComputedStyle(parent);
      if (overflowX === 'visible' && clipPath === 'none') return false;
      const box = parent.getBoundingClientRect();
      return text.left < box.left - 1 || text.right > box.right + 1;
    });
  }

  function coveredBy(element) {
    // What sticks may let the rest of the page slide over it, once that starts.
    if (parentsOf(element).some(isSticky)) {
      scrollTo({ top: 0, behavior: 'instant' });
      const [{ left, top, width, height }] = element.getClientRects();
      const found = document.elementFromPoint(
        left + width / 2,
        top + height / 2,
      );
      if (found && isPartOf(element, found)) return undefined;
    }
    // The middle is not enough: half of a button may be under something. Each
    // point is looked at in the middle of the window, away from its bars.
    for (const share of [0.5, 0.1, 0.9]) {
      const yOf = ({ top, height }) => top + height * share;
      scrollBy({
        top: yOf(element.getClientRects()[0]) - innerHeight / 2,
        behavior: 'instant',
      });
      const [box] = element.getClientRects();
      const found = document.elementFromPoint(
        box.left + box.width / 2,
        yOf(box),
      );
      if (!found) return document.body;
      if (!isPartOf(element, found)) return found;
    }
    return undefined;
  }

  function isSticky(parent) {
    return getComputedStyle(parent).position === 'sticky';
  }

  /** A link may lie around or over a whole card, so its card counts too. */
  function isPartOf(element, found) {
    return (
      element.contains(found) ||
      found.contains(element) ||
      [...(element.labels ?? [])].some((label) => label.contains(found)) ||
      Boolean(found.closest('a, button, label, li, article')?.contains(element))
    );
  }

  function parentsOf(element) {
    const parents = [];
    for (
      let parent = element.parentElement;
      parent && parent !== document.body;
      parent = parent.parentElement
    )
      parents.push(parent);
    return parents;
  }

  function nameOf(element) {
    const words =
      element.getAttribute('aria-label') ??
      (element.textContent.trim() || element.getAttribute('placeholder') || '');
    return `<${element.localName}> “${words.replace(/\s+/g, ' ').slice(0, 40)}” in ${ownerOf(element)}`;
  }

  function placeOf(element) {
    const name = element.classList[0];
    return `<${element.localName}${name ? `.${name}` : ''}> of ${ownerOf(element)}`;
  }

  /** The nearest component around it. */
  function ownerOf(element) {
    return (
      [element, ...parentsOf(element)].find(({ localName }) =>
        localName.includes('-'),
      )?.localName ?? 'the page'
    );
  }
}
