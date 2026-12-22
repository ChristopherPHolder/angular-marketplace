import { DOCUMENT, Service, inject } from '@angular/core';

const LEFT_OUT = 'data-left-out-of-print';
const AROUND = 'data-around-print';

/** A page prints whole only when nothing around it cuts it off. */
const STYLE = `@media print {
  [${LEFT_OUT}] { display: none !important; }
  [${AROUND}] {
    display: block !important;
    position: static !important;
    overflow: visible !important;
    block-size: auto !important;
    max-block-size: none !important;
    margin: 0 !important;
    padding: 0 !important;
    transform: none !important;
  }
}`;

/** Prints one part of a page, or saves it as a PDF, without the rest of it. */
@Service()
export class DocumentPrinter {
  private readonly page = inject(DOCUMENT);

  /** @param name what browsers call the file, such as "Invoice 1024" */
  print(element: Element, name: string): void {
    const browser = this.page.defaultView;
    if (!browser?.print) return;
    const title = this.page.title;
    const style = this.page.createElement('style');
    style.textContent = STYLE;
    this.page.head.append(style);
    const marked = this.markAround(element);
    this.page.title = name;

    browser.addEventListener(
      'afterprint',
      () => {
        this.page.title = title;
        style.remove();
        for (const one of marked) {
          one.removeAttribute(LEFT_OUT);
          one.removeAttribute(AROUND);
        }
      },
      { once: true },
    );
    browser.print();
  }

  private markAround(element: Element): Element[] {
    const marked: Element[] = [];
    let inside = element;
    while (inside.parentElement && inside !== this.page.body) {
      const parent = inside.parentElement;
      for (const sibling of Array.from(parent.children)) {
        if (sibling !== inside) mark(sibling, LEFT_OUT);
      }
      mark(parent, AROUND);
      inside = parent;
    }
    return marked;

    function mark(one: Element, name: string) {
      one.setAttribute(name, '');
      marked.push(one);
    }
  }
}
