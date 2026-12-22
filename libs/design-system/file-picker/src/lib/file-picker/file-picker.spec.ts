import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { fireEvent, screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { FilePicker, RejectedFile } from './file-picker';

describe(FilePicker, () => {
  it('lists the chosen files with their size', async () => {
    const { field, photos } = await mountPhotos();

    await userEvent.upload(field, [photoOf('front.jpg'), photoOf('side.jpg')]);

    expect(photos.getNames()).toEqual(['front.jpg', 'side.jpg']);
    expect(await screen.findByText('front.jpg')).toBeTruthy();
    expect(screen.getAllByText('2 kB')).toHaveLength(2);
  });

  it('adds to the files that are there, up to the limit', async () => {
    const { field, photos } = await mountPhotos();
    await userEvent.upload(field, [photoOf('front.jpg'), photoOf('side.jpg')]);

    await userEvent.upload(field, [photoOf('back.jpg'), photoOf('top.jpg')]);

    expect(photos.getNames()).toEqual(['front.jpg', 'side.jpg', 'back.jpg']);
    expect(photos.getProblems()).toEqual(['top.jpg: count']);
  });

  it('checks dropped files, which the browser lets through', async () => {
    const { field, photos } = await mountPhotos();

    fireEvent.drop(field, {
      dataTransfer: {
        files: [
          new File(['x'], 'notes.txt'),
          photoOf('huge.jpg', 9000),
          photoOf('a.jpg'),
        ],
      },
    });

    expect(photos.getNames()).toEqual(['a.jpg']);
    expect(photos.getProblems()).toEqual(['notes.txt: type', 'huge.jpg: size']);
  });

  it('takes a file out and keeps the focus nearby', async () => {
    const { field, photos } = await mountPhotos();
    await userEvent.upload(field, [photoOf('front.jpg'), photoOf('side.jpg')]);

    await userEvent.click(
      await screen.findByRole('button', { name: 'Remove front.jpg' }),
    );

    expect(photos.getNames()).toEqual(['side.jpg']);
    expect(document.activeElement).toBe(field);
  });

  it('replaces the file when there can only be one', async () => {
    const { field, photos } = await mountPhotos();
    photos.multiple.set(false);
    await expect.poll(() => field.multiple).toBe(false);

    await userEvent.upload(field, photoOf('front.jpg'));
    await userEvent.upload(field, photoOf('side.jpg'));

    expect(photos.getNames()).toEqual(['side.jpg']);
  });
});

function photoOf(name: string, size = 2000): File {
  return new File(['x'.repeat(size)], name, { type: 'image/jpeg' });
}

async function mountPhotos() {
  const { componentInstance: photos } = TestBed.createComponent(Photos);
  const field = await screen.findByLabelText<HTMLInputElement>('Add photos');
  await expect.poll(() => field.multiple).toBe(true);
  return { photos, field };
}

@Component({
  imports: [FilePicker],
  template: `
    <ds-file-picker
      accept="image/*"
      [multiple]="multiple()"
      [maxFiles]="3"
      [maxSize]="5000"
      [removeLabel]="removeLabel"
      [(value)]="files"
      (rejected)="rejected.set($event)"
      >Add photos</ds-file-picker
    >
  `,
})
class Photos {
  readonly multiple = signal(true);
  readonly files = signal<readonly File[]>([]);
  readonly rejected = signal<readonly RejectedFile[]>([]);
  readonly removeLabel = (file: File) => `Remove ${file.name}`;

  getNames() {
    return this.files().map(({ name }) => name);
  }

  getProblems() {
    return this.rejected().map(({ file, reason }) => `${file.name}: ${reason}`);
  }
}
