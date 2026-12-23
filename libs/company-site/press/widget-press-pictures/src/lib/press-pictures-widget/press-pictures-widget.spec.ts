import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { providePressFakes } from '@marketplace/company-site/press/testing';
import { provideWidget } from '@marketplace/core/widgets/util';
import {
  MediaAssetRepositoryFake,
  mediaAssetMother,
} from '@marketplace/entities/media-asset/testing';
import { PressPicturesWidget } from './press-pictures-widget';

describe(PressPicturesWidget, () => {
  it('says who took a picture, and lets people keep it', async () => {
    mountPictures();

    const pier = await screen.findByRole('link', { name: /Download “A pier”/ });
    expect(pier).toHaveProperty('download', 'pier.jpg');
    expect(screen.getByText('Picture: Lindis Farrow')).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('shows them large', async () => {
    mountPictures();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Show “A boat” large' }),
    );

    expect(await screen.findByText('A boat. Picture: Archive')).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('says what to do when there are none', async () => {
    mountPictures({ folder: 'Empty' });

    expect(
      await screen.findByText(
        'There are no pictures yet. Write to us, and we send some.',
      ),
    ).toBeInstanceOf(HTMLElement);
  });

  function mountPictures(options = {}) {
    TestBed.configureTestingModule({
      providers: [providePressFakes(), provideWidget({ options })],
    });
    const picture = {
      src: 'data:image/svg+xml,x',
      alt: '',
      width: 4,
      height: 3,
    };
    const common = {
      status: 'ready',
      kind: 'image',
      folder: 'Press',
      picture,
    } as const;
    TestBed.inject(MediaAssetRepositoryFake).setMediaAssets([
      mediaAssetMother.build({
        ...common,
        id: 'demo:1',
        name: 'pier.jpg',
        alt: 'A pier',
        credit: 'Lindis Farrow',
      }),
      mediaAssetMother.build({
        ...common,
        id: 'demo:2',
        name: 'zboat.jpg',
        alt: 'A boat',
        credit: 'Archive',
      }),
    ]);
    TestBed.createComponent(PressPicturesWidget);
  }
});
