import {
  LineKind,
  RichLine,
  RichSpan,
  TextPosition,
  TextSelection,
  groupLines,
  joinSpans,
  safeLink,
} from '@marketplace/core/editor/util';

const TAGS: Readonly<Record<LineKind, string>> = {
  paragraph: 'p',
  heading: 'h3',
  subheading: 'h4',
  quote: 'blockquote',
  bullet: 'li',
  number: 'li',
  picture: 'figure',
};
const LINES = 'p,div,h1,h2,h3,h4,h5,h6,blockquote,li,figure';
const NO_TEXT = 'script,style,title,template,noscript,iframe,svg,math';

/** Element by element, so text always stays text. */
export function drawLines(page: Document, lines: readonly RichLine[]): Node[] {
  return groupLines(lines).flatMap(({ kind, lines: group }) => {
    const elements = group.map((line) => drawLine(page, line));
    if (kind !== 'bullet' && kind !== 'number') return elements;
    const list = page.createElement(kind === 'bullet' ? 'ul' : 'ol');
    list.append(...elements);
    return [list];
  });
}

function drawLine(page: Document, { kind, text, picture }: RichLine) {
  const element = page.createElement(TAGS[kind]);
  if (picture) {
    const image = page.createElement('img');
    Object.assign(image, picture);
    element.contentEditable = 'false';
    element.append(image);
    return element;
  }
  element.append(...text.map((span) => drawSpan(page, span)));
  // Without it, an empty line has no height and no place for the cursor.
  if (!text.length) element.append(page.createElement('br'));
  return element;
}

function drawSpan(page: Document, span: RichSpan): Node {
  let node: Node = page.createTextNode(span.text);
  const wrap = (tag: string) => {
    const element = page.createElement(tag);
    element.append(node);
    node = element;
    return element;
  };
  if (span.italic) wrap('em');
  if (span.bold) wrap('strong');
  if (span.link) wrap('a').setAttribute('href', span.link);
  return node;
}

/** What people typed or pasted. Knows the few things it wants, not the many it doesn't. */
export function readLines(
  root: ParentNode,
  { isPasted = false } = {},
): RichLine[] {
  const lines: RichLine[] = [];
  let open: { kind: LineKind; text: RichSpan[] } | undefined;
  root.childNodes.forEach((node) => read(node, 'paragraph', {}));
  close();
  return lines;

  function read(node: Node, kind: LineKind, marks: Omit<RichSpan, 'text'>) {
    if (node.nodeType === Node.TEXT_NODE) {
      const text = node.nodeValue ?? '';
      write(isPasted ? text.replace(/\s+/g, ' ') : text, kind, marks);
    }
    if (!isElement(node) || node.matches(NO_TEXT)) return;
    if (node.matches('br')) {
      if (node.nextSibling) write('\n', kind, marks);
      return;
    }
    if (node.matches('img')) {
      if (!isPasted) addPicture(node as HTMLImageElement);
      return;
    }
    const isLine = node.matches(LINES);
    if (isLine || node.matches('ul,ol,table,tr')) close();
    const before = lines.length;
    const own = isLine ? kindOf(node, kind) : kind;
    const inside = { ...marks, ...marksOf(node) };
    node.childNodes.forEach((child) => read(child, own, inside));
    if (!isLine) return;
    close();
    const isEmpty = lines.length === before && !node.matches('figure');
    if (isEmpty && !isPasted) lines.push({ kind: own, text: [] });
  }

  function write(text: string, kind: LineKind, marks: Omit<RichSpan, 'text'>) {
    // The space between two tags is nobody's text.
    if (!open && !text.trim()) return;
    open ??= { kind, text: [] };
    open.text.push({ ...marks, text });
  }

  function addPicture(image: HTMLImageElement) {
    close();
    // Attributes are what we wrote. Properties are what the browser made of
    // it: the whole address, and the size on this screen.
    const written = (name: string) => image.getAttribute(name) ?? '';
    const picture = {
      src: written('src'),
      alt: image.alt,
      width: Number(written('width')),
      height: Number(written('height')),
    };
    lines.push({ kind: 'picture', text: [], picture });
  }

  function close() {
    if (open) lines.push({ kind: open.kind, text: joinSpans(open.text) });
    open = undefined;
  }
}

function kindOf(element: Element, outside: LineKind): LineKind {
  if (element.matches('h1,h2,h3')) return 'heading';
  if (element.matches('h4,h5,h6')) return 'subheading';
  if (element.matches('blockquote')) return 'quote';
  if (element.matches('ol > li')) return 'number';
  if (element.matches('li')) return 'bullet';
  return outside;
}

function marksOf(element: Element): Omit<RichSpan, 'text'> {
  const link = element.matches('a') && safeLink(element.getAttribute('href'));
  return {
    ...(element.matches('b,strong') && { bold: true }),
    ...(element.matches('i,em') && { italic: true }),
    ...(link && { link }),
  };
}

export function readSelection(root: Element): TextSelection | undefined {
  const selection = root.ownerDocument.getSelection();
  if (!selection?.rangeCount) return undefined;
  const range = selection.getRangeAt(0);
  if (!root.contains(range.commonAncestorContainer)) return undefined;
  const lines = lineElements(root);
  return {
    from: positionOf(lines, range.startContainer, range.startOffset),
    to: positionOf(lines, range.endContainer, range.endOffset),
  };
}

export function select(root: Element, { from, to }: TextSelection): void {
  const lines = lineElements(root);
  const start = pointAt(lines[from.line] ?? root, from.offset);
  const end = pointAt(lines[to.line] ?? root, to.offset);
  root.ownerDocument.getSelection()?.setBaseAndExtent(...start, ...end);
}

function lineElements(root: Element): Element[] {
  return Array.from(root.children).flatMap((element) =>
    element.matches('ul,ol') ? Array.from(element.children) : [element],
  );
}

function positionOf(
  lines: readonly Element[],
  node: Node,
  offset: number,
): TextPosition {
  const line = lines.findIndex((one) => one.contains(node));
  // Around the lines, such as after selecting everything.
  if (line < 0) {
    const last = lines.length - 1;
    return offset === 0 || last < 0
      ? { line: 0, offset: 0 }
      : { line: last, offset: (lines[last].textContent ?? '').length };
  }
  const range = node.ownerDocument?.createRange();
  range?.setStart(lines[line], 0);
  range?.setEnd(node, offset);
  return { line, offset: `${range ?? ''}`.length };
}

function pointAt(line: Element, offset: number): [Node, number] {
  const walker = line.ownerDocument.createTreeWalker(line, 4 /* text */);
  let rest = offset;
  for (let node = walker.nextNode(); node; node = walker.nextNode()) {
    const { length } = node.nodeValue ?? '';
    if (rest <= length) return [node, rest];
    rest -= length;
  }
  return [line, 0];
}

function isElement(node: Node): node is Element {
  return node.nodeType === Node.ELEMENT_NODE;
}
