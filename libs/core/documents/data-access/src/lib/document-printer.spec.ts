import { DOCUMENT } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { DocumentPrinter } from './document-printer';

describe(DocumentPrinter, () => {
  it('prints the document alone, and puts everything back', () => {
    const { printer, invoice, seen } = createPage();
    const before = document.body.innerHTML;

    printer.print(invoice, 'Invoice 1024');

    expect(seen).toEqual({
      title: 'Invoice 1024',
      leftOut: ['NAV', 'ASIDE'],
      around: ['BODY', 'MAIN'],
    });
    window.dispatchEvent(new Event('afterprint'));
    expect(document.title).toBe('Orders');
    expect(document.body.innerHTML).toBe(before);
  });

  function createPage() {
    const seen: { title?: string; leftOut?: string[]; around?: string[] } = {};
    // jsdom has a print function that only complains.
    window.print = () => {
      seen.title = document.title;
      seen.leftOut = tagsWith('data-left-out-of-print');
      seen.around = tagsWith('data-around-print');
    };
    const page = TestBed.inject(DOCUMENT);
    page.title = 'Orders';
    page.body.innerHTML =
      '<nav></nav><main><aside></aside><article>Invoice</article></main>';
    const invoice = page.querySelector('article');
    if (!invoice) throw new Error('There is no invoice');
    return { printer: TestBed.inject(DocumentPrinter), invoice, seen };
  }

  function tagsWith(attribute: string) {
    return Array.from(
      document.querySelectorAll(`body [${attribute}], body[${attribute}]`),
      ({ tagName }) => tagName,
    );
  }
});
