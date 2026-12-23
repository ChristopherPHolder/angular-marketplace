import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { Picture, Upload } from '@marketplace/core/media/util';
import { PhotoBoard } from './photo-board';

const photo = (name: string, alt = name): Picture => ({
  src: `/${name}.jpg`,
  alt,
  width: 800,
  height: 600,
});

describe(PhotoBoard, () => {
  it('puts another photo on the card', async () => {
    const { board } = mountBoard([photo('Front'), photo('Back')]);

    await userEvent.click(screen.getByRole('button', { name: 'Put it first' }));

    expect(board.photos().map(({ alt }) => alt)).toEqual(['Back', 'Front']);
  });

  it('takes in what arrived, and asks what it shows', async () => {
    const { board } = mountBoard([]);

    board.uploads.set([
      {
        name: 'IMG_2093.jpg',
        state: signal('done'),
        progress: signal(1),
        picture: signal(photo('one', 'IMG_2093.jpg')),
      },
    ]);

    expect(await screen.findByText('Say what it shows')).toBeInstanceOf(
      HTMLElement,
    );
    expect(board.photos()).toMatchObject([{ src: '/one.jpg', alt: '' }]);
    expect(board.uploads()).toEqual([]);
  });

  it('takes a photo off', async () => {
    const { board } = mountBoard([photo('Front')]);

    await userEvent.click(screen.getByRole('button', { name: 'Remove' }));

    expect(board.photos()).toEqual([]);
  });

  function mountBoard(photos: readonly Picture[]) {
    const { componentInstance } = TestBed.createComponent(Board);
    componentInstance.photos.set(photos);
    TestBed.tick();
    return { board: componentInstance };
  }
});

@Component({
  imports: [PhotoBoard],
  template: `<selling-photo-board
    [(photos)]="photos"
    [uploads]="uploads()"
    (uploadRemoved)="remove($event)"
  />`,
})
class Board {
  readonly photos = signal<readonly Picture[]>([]);
  readonly uploads = signal<readonly Upload[]>([]);

  protected remove(upload: Upload): void {
    this.uploads.update((all) => all.filter((one) => one !== upload));
  }
}
