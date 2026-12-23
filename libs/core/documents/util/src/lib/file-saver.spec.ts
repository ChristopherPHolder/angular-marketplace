import { TestBed } from '@angular/core/testing';
import { FileSaver } from './file-saver';

describe(FileSaver, () => {
  it('offers a file with the right name', async () => {
    const saved = watchDownloads();

    TestBed.inject(FileSaver).saveCsv('views', 'Day,Views');

    expect(saved).toEqual([{ name: 'views.csv', file: expect.any(Blob) }]);
  });

  it('writes a text with its own ending', async () => {
    const saved = watchDownloads();

    TestBed.inject(FileSaver).save('codes.txt', 'abc-def');

    const [{ name, file }] = saved;
    expect(name).toBe('codes.txt');
    expect(file).toHaveProperty('size', 'abc-def'.length);
    expect(file).toHaveProperty('type', 'text/plain;charset=utf-8');
  });

  /** jsdom can't download anything. */
  function watchDownloads() {
    const saved: { name: string; file: unknown }[] = [];
    let file: unknown;
    const { createObjectURL, revokeObjectURL } = URL;
    URL.createObjectURL = (blob) => {
      file = blob;
      return 'blob:made-up';
    };
    URL.revokeObjectURL = () => undefined;
    const press = (event: Event) => {
      event.preventDefault();
      saved.push({ name: (event.target as HTMLAnchorElement).download, file });
    };
    const create = document.createElement.bind(document);
    document.createElement = (name: string) => {
      const element = create(name);
      element.addEventListener('click', press);
      return element;
    };
    onTestFinished(() => {
      Object.assign(URL, { createObjectURL, revokeObjectURL });
      document.createElement = create;
    });
    return saved;
  }
});
