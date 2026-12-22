import { Service } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { FileSender, SendOptions } from './file-sender';
import { Uploads } from './uploads';

describe(Uploads, () => {
  it('sends a file and gets a picture back', async () => {
    const { uploads, sender } = createUploads();

    uploads.add([photo('loft.jpg')]);
    await expect.poll(() => sender.sending()).toEqual(['loft.jpg']);
    sender.progress('loft.jpg', 0.5);
    expect(uploads.all()[0].progress()).toBe(0.5);
    sender.finish('loft.jpg');

    await expect.poll(uploads.pictures).toMatchObject([{ alt: 'Loft' }]);
    expect(uploads.isBusy()).toBe(false);
  });

  it('sends three at a time', async () => {
    const { uploads, sender } = createUploads();

    uploads.add(['1', '2', '3', '4'].map(photo));
    await expect.poll(() => sender.sending()).toEqual(['1', '2', '3']);
    sender.finish('2');

    await expect.poll(() => sender.sending()).toEqual(['1', '3', '4']);
  });

  it('can be tried again after a failure', async () => {
    const { uploads, sender } = createUploads();
    uploads.add([photo('loft.jpg')]);
    await expect.poll(() => sender.sending()).toEqual(['loft.jpg']);
    sender.fail('loft.jpg');
    await expect.poll(() => uploads.all()[0].state()).toBe('failed');

    uploads.retry(uploads.all()[0]);

    await expect.poll(() => uploads.all()[0].state()).toBe('sending');
  });

  it('stops sending what is removed', async () => {
    const { uploads, sender } = createUploads();
    uploads.add([photo('loft.jpg')]);
    await expect.poll(() => sender.sending()).toEqual(['loft.jpg']);

    uploads.remove(uploads.all()[0]);

    expect(sender.sending()).toEqual([]);
    expect(uploads.all()).toEqual([]);
  });

  function createUploads() {
    TestBed.configureTestingModule({
      providers: [
        Uploads,
        provideApiClientFake(),
        FileSenderFake,
        { provide: FileSender, useExisting: FileSenderFake },
      ],
    });
    TestBed.inject(ApiClientFake)
      .onPost('media/uploads', { id: '7', url: 'https://media.example/7' })
      .onPost('media/uploads/7/finish', {
        src: '/media/7.jpg',
        alt: 'Loft',
        width: 800,
        height: 600,
      });
    return {
      uploads: TestBed.inject(Uploads),
      sender: TestBed.inject(FileSenderFake),
    };
  }

  function photo(name: string) {
    return new File(['pixels'], name, { type: 'image/jpeg' });
  }
});

/** Holds every file until the test says how it ended. */
@Service({ autoProvided: false })
class FileSenderFake extends FileSender {
  private readonly files = new Map<
    string,
    SendOptions & { resolve: () => void; reject: (error: Error) => void }
  >();

  override send(_: string, file: File, options: SendOptions) {
    return new Promise<void>((resolve, reject) => {
      this.files.set(file.name, { ...options, resolve, reject });
      options.signal.addEventListener('abort', () => this.fail(file.name));
    });
  }

  sending() {
    return [...this.files.keys()];
  }
  progress(name: string, share: number) {
    this.files.get(name)?.onProgress(share);
  }
  finish(name: string) {
    this.files.get(name)?.resolve();
    this.files.delete(name);
  }
  fail(name: string) {
    this.files.get(name)?.reject(new Error('Offline'));
    this.files.delete(name);
  }
}
