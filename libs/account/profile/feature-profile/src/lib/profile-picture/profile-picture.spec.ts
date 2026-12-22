import { inputBinding, outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { UPLOADED, provideUploadsFake } from '@marketplace/core/media/testing';
import { Picture } from '@marketplace/core/media/util';
import { ProfilePicture } from './profile-picture';

describe(ProfilePicture, () => {
  it('sends the part that others should see', async () => {
    const { pictures } = mountPicture();

    await choose(new File(['a face'], 'me.jpg', { type: 'image/jpeg' }));
    await userEvent.click(
      await screen.findByRole('button', { name: 'Use this part' }),
    );

    await expect.poll(() => pictures).toEqual([UPLOADED]);
    expect(screen.queryByRole('dialog')).toBeNull();
  });

  it('says what is wrong with a file before it is sent', async () => {
    const { pictures } = mountPicture();

    await choose(new File([''], 'me.jpg', { type: 'image/jpeg' }));

    expect(await screen.findByText('me.jpg is empty')).toBeInstanceOf(
      HTMLElement,
    );
    expect(screen.queryByRole('dialog')).toBeNull();
    expect(pictures).toEqual([]);
  });

  it('keeps everything as it was when somebody changes their mind', async () => {
    const { pictures } = mountPicture();

    await choose(new File(['a face'], 'me.jpg', { type: 'image/jpeg' }));
    await userEvent.click(
      await screen.findByRole('button', { name: 'Cancel' }),
    );

    await expect.poll(() => screen.queryByRole('dialog')).toBeNull();
    expect(pictures).toEqual([]);
  });

  const choose = async (file: File) =>
    userEvent.upload(await screen.findByLabelText('Picture of you'), file);

  /** jsdom keeps no files and draws nothing. */
  beforeEach(() => {
    const { createObjectURL, revokeObjectURL } = URL;
    const { getContext, toBlob } = HTMLCanvasElement.prototype;
    URL.createObjectURL = () => 'blob:face';
    URL.revokeObjectURL = () => undefined;
    HTMLCanvasElement.prototype.getContext = () => null;
    HTMLCanvasElement.prototype.toBlob = (done, type) =>
      done(new Blob(['the part'], { type }));
    return () => {
      Object.assign(URL, { createObjectURL, revokeObjectURL });
      Object.assign(HTMLCanvasElement.prototype, { getContext, toBlob });
    };
  });

  function mountPicture() {
    TestBed.configureTestingModule({ providers: [provideUploadsFake()] });
    const pictures: Picture[] = [];
    TestBed.createComponent(ProfilePicture, {
      bindings: [
        inputBinding('name', () => 'Ada Buyer'),
        outputBinding<Picture>('changed', (picture) => pictures.push(picture)),
      ],
    });
    return { pictures };
  }
});
