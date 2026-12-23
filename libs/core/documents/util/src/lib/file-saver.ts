import { DOCUMENT, Service, inject } from '@angular/core';

/** Hands the person a file that was made in the browser. */
@Service()
export class FileSaver {
  private readonly document = inject(DOCUMENT);

  saveCsv(name: string, csv: string): void {
    // Without this mark, some spreadsheets show "Ã¤" instead of "ä".
    this.save(`${name}.csv`, '\uFEFF' + csv, 'text/csv');
  }

  /**
   * @param name with its ending, such as `my-data.json`
   * @param type such as `text/calendar`
   */
  save(name: string, content: string, type = 'text/plain'): void {
    const file = new Blob([content], { type: `${type};charset=utf-8` });
    const link = this.document.createElement('a');
    link.href = URL.createObjectURL(file);
    link.download = name;
    link.click();
    URL.revokeObjectURL(link.href);
  }
}
