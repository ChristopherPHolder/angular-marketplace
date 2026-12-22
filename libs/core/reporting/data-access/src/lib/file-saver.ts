import { DOCUMENT, Service, inject } from '@angular/core';

/** Hands the person a file that was made in the browser. */
@Service()
export class FileSaver {
  private readonly document = inject(DOCUMENT);

  saveCsv(name: string, csv: string): void {
    // Without this mark, some spreadsheets show "Ã¤" instead of "ä".
    const file = new Blob(['\uFEFF', csv], { type: 'text/csv;charset=utf-8' });
    const link = this.document.createElement('a');
    link.href = URL.createObjectURL(file);
    link.download = `${name}.csv`;
    link.click();
    URL.revokeObjectURL(link.href);
  }
}
