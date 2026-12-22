import { inputBinding, outputBinding, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { Picture, Upload, UploadState } from '@marketplace/core/media/util';
import { PictureUploads } from './picture-uploads';

describe(PictureUploads, () => {
  it('takes photos, and says why it leaves out something else', async () => {
    const { added } = mountUploads();
    const front = photo('front.jpg');

    await userEvent.upload(field(), [
      front,
      new File(['words'], 'notes.txt', { type: 'text/plain' }),
    ]);

    expect(added).toHaveBeenCalledExactlyOnceWith([front]);
    expect(
      await screen.findByText('notes.txt is not a kind of file we can use'),
    ).toBeInstanceOf(HTMLElement);
  });

  it('stops at the most there can be', async () => {
    const { added } = mountUploads([upload('done')], 2);

    await userEvent.upload(field(), [photo('a.jpg'), photo('b.jpg')]);

    expect(added.mock.lastCall?.[0]).toHaveLength(1);
    expect(await screen.findByText('You can add up to 2')).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('offers to send again what didn’t arrive', async () => {
    const failed = upload('failed');
    const { retried } = mountUploads([failed]);

    await userEvent.click(
      await screen.findByRole('button', { name: 'Try again' }),
    );

    expect(retried).toHaveBeenCalledExactlyOnceWith(failed);
  });

  it('takes one out again', async () => {
    const done = upload('done');
    const { removed } = mountUploads([done]);

    await userEvent.click(
      await screen.findByRole('button', { name: 'Remove side.jpg' }),
    );

    expect(removed).toHaveBeenCalledExactlyOnceWith(done);
  });

  const field = () =>
    document.querySelector('input[type=file]') as HTMLInputElement;

  const photo = (name: string) =>
    new File(['pixels'], name, { type: 'image/jpeg' });

  function upload(state: UploadState): Upload {
    const picture: Picture = {
      src: 'data:,',
      alt: '',
      width: 8,
      height: 8,
    };
    return {
      name: 'side.jpg',
      state: signal(state),
      progress: signal(0.5),
      picture: signal(state === 'done' ? picture : undefined),
    };
  }

  function mountUploads(uploads: readonly Upload[] = [], most = 12) {
    const added = vi.fn<(files: readonly File[]) => void>();
    const removed = vi.fn<(upload: Upload) => void>();
    const retried = vi.fn<(upload: Upload) => void>();
    TestBed.createComponent(PictureUploads, {
      bindings: [
        inputBinding('uploads', () => uploads),
        inputBinding('most', () => most),
        outputBinding('added', added),
        outputBinding('removed', removed),
        outputBinding('retried', retried),
      ],
    });
    TestBed.tick();
    return { added, removed, retried };
  }
});
