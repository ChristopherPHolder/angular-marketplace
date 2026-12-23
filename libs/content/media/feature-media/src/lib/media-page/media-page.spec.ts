import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import {
  MediaSeed,
  image,
  provideMediaFakes,
} from '@marketplace/content/media/testing';
import { MediaAssetRepositoryFake } from '@marketplace/entities/media-asset/testing';
import { screen, within } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { MediaPage } from './media-page';

const names = () =>
  screen
    .queryAllByRole('link')
    .map(({ textContent }) => textContent?.trim())
    .filter((name) => name?.includes('.'));

describe(MediaPage, () => {
  it('opens a folder, and all files again', async () => {
    await openPage();
    await expect.poll(names).toHaveLength(3);

    await userEvent.click(screen.getByRole('button', { name: /Banners/ }));
    await expect.poll(names).toEqual(['boat.jpg']);

    await userEvent.click(screen.getByRole('button', { name: /All files/ }));
    await expect.poll(names).toHaveLength(3);
  });

  it('finds pictures that nobody described', async () => {
    await openPage({
      files: [
        image(),
        image({ id: 'demo:2', name: 'bare.jpg', alt: undefined }),
      ],
    });

    await userEvent.click(
      await screen.findByRole('button', { name: 'Without a description' }),
    );

    await expect.poll(names).toEqual(['bare.jpg']);
  });

  it('moves several files into a new folder', async () => {
    const fake = await openPage();
    for (const name of ['pier.jpg', 'boat.jpg']) {
      await userEvent.click(
        await screen.findByRole('checkbox', { name: `Choose ${name}` }),
      );
    }

    await userEvent.type(screen.getByLabelText('Move to'), 'Harbour');
    await userEvent.click(screen.getByRole('button', { name: 'Move' }));

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Move' }))
      .toBeNull();
    expect(
      fake.getMediaAssets().map(({ name, folder }) => `${folder}/${name}`),
    ).toEqual(['Harbour/pier.jpg', 'Harbour/boat.jpg', 'Products/tour.mp4']);
  });

  it('adds a picture to the folder somebody is in', async () => {
    const fake = await openPage();
    await userEvent.click(
      await screen.findByRole('button', { name: /Banners/ }),
    );

    await userEvent.click(screen.getByRole('button', { name: 'Add pictures' }));
    const dialog = await screen.findByRole('dialog');
    const field = dialog.querySelector<HTMLInputElement>('input[type=file]');
    await userEvent.upload(
      field as HTMLInputElement,
      new File(['pixels'], 'mast.jpg', { type: 'image/jpeg' }),
    );

    await expect.poll(names).toEqual(['mast.jpg', 'boat.jpg']);
    expect(within(dialog).getByLabelText('Folder')).toHaveProperty(
      'value',
      'Banners',
    );
    expect(fake.getMediaAssets()[0]).toMatchObject({
      folder: 'Banners',
      status: 'ready',
      bytes: 6,
    });
  });

  async function openPage(seed?: MediaSeed) {
    TestBed.configureTestingModule({
      providers: [
        provideRouter([{ path: '**', component: MediaPage }]),
        provideMediaFakes(seed),
      ],
    });
    await RouterTestingHarness.create('/');
    return TestBed.inject(MediaAssetRepositoryFake);
  }
});
