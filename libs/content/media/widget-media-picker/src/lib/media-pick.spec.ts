import { EnvironmentInjector, runInInjectionContext } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import {
  film,
  image,
  provideMediaFakes,
} from '@marketplace/content/media/testing';
import { Actions } from '@marketplace/core/actions/util';
import { MediaChoice, MediaWish } from '@marketplace/core/media/data-access';
import { UPLOADED } from '@marketplace/core/media/testing';
import { screen, within } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { mediaPick } from './media-pick';

const boat = { src: '/boat.jpg', alt: 'A boat', width: 4, height: 3 };

describe('mediaPick', () => {
  it('gives the picture somebody presses, and closes', async () => {
    const answer = ask();

    await userEvent.click(await tile('boat.jpg'));

    await expect(answer).resolves.toEqual([boat]);
    expect(screen.queryByRole('dialog')).toBeNull();
  });

  it('never offers a film, or what is put away', async () => {
    const answer = ask();
    await tile('boat.jpg');

    expect(screen.queryByRole('button', { name: 'tour.mp4' })).toBeNull();
    expect(screen.queryByRole('button', { name: 'old.jpg' })).toBeNull();

    await userEvent.click(screen.getByRole('button', { name: 'Close' }));
    await expect(answer).resolves.toEqual([]);
  });

  it('collects several, in the order somebody chose them', async () => {
    const answer = ask({ many: true });

    await userEvent.click(await tile('pier.jpg'));
    await userEvent.click(await tile('boat.jpg'));
    await userEvent.click(await tile('pier.jpg'));
    await userEvent.click(await tile('pier.jpg'));
    await userEvent.click(
      screen.getByRole('button', { name: 'Use these (2)' }),
    );

    await expect(answer).resolves.toMatchObject([
      { src: '/boat.jpg' },
      { src: '/pier.jpg' },
    ]);
  });

  it('starts with what somebody looks for', async () => {
    void ask({ search: 'boat' });

    await tile('boat.jpg');
    expect(screen.queryByRole('button', { name: 'pier.jpg' })).toBeNull();
    await userEvent.click(screen.getByRole('button', { name: 'Close' }));
  });

  it('uses a new picture as soon as it is there', async () => {
    const answer = ask();
    const dialog = await screen.findByRole('dialog');
    const field = dialog.querySelector('input[type=file]') as HTMLInputElement;

    await userEvent.upload(
      field,
      new File(['pixels'], 'mast.jpg', { type: 'image/jpeg' }),
    );

    await expect(answer).resolves.toEqual([UPLOADED]);
  });

  const tile = async (name: string) =>
    within(await screen.findByRole('dialog')).findByRole('button', { name });

  function ask(wish?: MediaWish) {
    TestBed.configureTestingModule({
      providers: [
        provideRouter([]),
        provideMediaFakes({
          files: [
            image(),
            image({ id: 'demo:2', name: 'boat.jpg', picture: boat }),
            image({ id: 'demo:3', name: 'old.jpg', status: 'archived' }),
            film(),
          ],
        }),
        {
          provide: Actions,
          useFactory: (): Actions => {
            const injector = TestBed.inject(EnvironmentInjector);
            return {
              isAvailable: () => true,
              run: async () =>
                runInInjectionContext(injector, () => mediaPick({})),
            };
          },
        },
      ],
    });
    return TestBed.inject(MediaChoice).ask(wish);
  }
});
