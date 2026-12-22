import { inputBinding, outputBinding, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { fireEvent, screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { Picture, withFocus } from '@marketplace/core/media/util';
import { MediaGallery } from './media-gallery/media-gallery';
import { MediaImage } from './media-image/media-image';

describe(MediaImage, () => {
  it('lets the browser pick a size, and waits until it is near', async () => {
    mountImage();

    const image = await screen.findByRole('img', { name: 'Loft' });

    expect(image.getAttribute('srcset')).toContain(
      '/media/Loft.jpg?w=640 640w',
    );
    expect(image.getAttribute('loading')).toBe('lazy');
  });

  it('keeps in view what matters', async () => {
    const { picture } = mountImage();
    const image = await screen.findByRole('img', { name: 'Loft' });
    expect(image.style.objectPosition).toBe('');

    picture.set(withFocus(pictureOf('Loft'), { x: 0.2, y: 0.75 }));

    await expect.poll(() => image.style.objectPosition).toBe('20% 75%');
  });

  it('says what should be there when it can not load', async () => {
    const { picture } = mountImage();

    fireEvent.error(await screen.findByRole('img', { name: 'Loft' }));
    await screen.findByText('Loft');

    picture.set(pictureOf('Attic'));
    await expect.poll(() => screen.getByRole('img').tagName).toBe('IMG');
  });

  function mountImage() {
    const picture = signal(pictureOf('Loft'));
    TestBed.createComponent(MediaImage, {
      bindings: [inputBinding('picture', picture)],
    });
    return { picture };
  }
});

describe(MediaGallery, () => {
  it('goes to the picture of a thumbnail', async () => {
    mountGallery();
    await screen.findByText('1 of 3');

    await userEvent.click(wideButton('Show picture 2'));
    await screen.findByText('2 of 3');

    await userEvent.click(wideButton('Next picture'));
    await screen.findByText('3 of 3');
    expect(wideButton('Next picture')).toMatchObject({ disabled: true });
  });

  it('follows somebody who swipes', async () => {
    mountGallery();
    await screen.findByText('1 of 3');
    const [track] = screen.getAllByRole('list');

    Object.defineProperty(track, 'clientWidth', { value: 300 });
    track.scrollLeft = 290;
    fireEvent.scroll(track);

    await screen.findByText('2 of 3');
  });

  it('asks to enlarge the picture that is pressed', async () => {
    const { opened } = mountGallery();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Enlarge picture 2: Attic' }),
    );

    expect(opened).toHaveBeenCalledWith(1);
  });

  /** Only shown with enough room, and jsdom has none. */
  function wideButton(name: string) {
    return screen.getByLabelText<HTMLButtonElement>(name);
  }

  function mountGallery() {
    const opened = vi.fn<(index: number) => void>();
    const pictures = ['Loft', 'Attic', 'Garden'].map(pictureOf);
    TestBed.createComponent(MediaGallery, {
      bindings: [
        inputBinding('label', () => 'Harbour loft'),
        inputBinding('pictures', () => pictures),
        outputBinding('opened', opened),
      ],
    });
    return { opened };
  }
});

function pictureOf(alt: string): Picture {
  return { src: `/media/${alt}.jpg`, alt, width: 1200, height: 800 };
}
