import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { fireEvent, screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { UPLOADED } from '@marketplace/core/media/testing';
import { FilmFrames } from '@marketplace/content/media/data-access';
import {
  film,
  image,
  provideMediaFakes,
  provideRouteId,
} from '@marketplace/content/media/testing';
import { MediaAsset } from '@marketplace/entities/media-asset/model';
import { MediaAssetRepositoryFake } from '@marketplace/entities/media-asset/testing';
import { VideoTrimmerPage } from './video-trimmer-page';

const press = async (name: string) =>
  userEvent.click(await screen.findByRole('button', { name }));

describe(VideoTrimmerPage, () => {
  it('cuts a film where it stands', async () => {
    const { fake } = await openPage();

    standAt(4);
    await press('Start here');
    standAt(10);
    await press('Stop here');
    expect(screen.getByText('0:06 of 0:24 stay')).toBeInstanceOf(HTMLElement);
    await press('Save');

    await screen.findByText(/This part plays everywhere/);
    expect(fake.getMediaAssets()).toMatchObject([
      { address: '/tour.mp4', clipStart: 4, clipEnd: 10 },
    ]);
  });

  it('believes the film, not what somebody wrote down', async () => {
    await openPage();

    Object.defineProperty(view(), 'duration', { value: 30 });
    fireEvent(view(), new Event('loadedmetadata'));

    expect(await screen.findByText('0:30 of 0:30 stay')).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('shows all of it again', async () => {
    const { fake } = await openPage(film({ clipStart: 5, clipEnd: 8 }));
    expect(screen.getByText('0:03 of 0:24 stay')).toBeInstanceOf(HTMLElement);

    await press('Show all of it');
    await press('Save');

    await expect
      .poll(() => fake.getMediaAssets()[0])
      .toMatchObject({ clipStart: 0, clipEnd: 24 });
  });

  it('takes the picture of the film out of the film', async () => {
    const { fake, taken } = await openPage(film({ alt: 'A walk' }));

    standAt(7);
    await press('Use this moment as its picture');

    await screen.findByText(/This moment is the picture/);
    expect(taken).toEqual([['/tour.mp4', 7, 'tour.jpg']]);
    expect(fake.getMediaAssets()[0].picture).toMatchObject({
      src: UPLOADED.src,
      alt: 'A walk',
    });
  });

  it('has nothing to do for a picture', async () => {
    await openPage(image());

    expect(
      await screen.findByText('Only films can be cut here'),
    ).toBeInstanceOf(HTMLElement);
  });

  const view = () => screen.getByLabelText<HTMLVideoElement>(/tour|walk|pier/);

  function standAt(moment: number) {
    view().currentTime = moment;
    fireEvent(view(), new Event('timeupdate'));
  }

  async function openPage(asset: MediaAsset = film({ alt: 'The tour' })) {
    const taken: unknown[] = [];
    TestBed.configureTestingModule({
      providers: [
        provideRouter([]),
        provideRouteId(asset.id),
        provideMediaFakes({ files: [asset] }),
        {
          provide: FilmFrames,
          useValue: {
            async *strip() {
              yield 'data:image/gif;base64,';
            },
            take: async (...order) => {
              taken.push(order);
              return new File(['still'], order[2], { type: 'image/jpeg' });
            },
          } satisfies Pick<FilmFrames, 'strip' | 'take'>,
        },
      ],
    });
    TestBed.createComponent(VideoTrimmerPage);
    await screen.findByText(/stay$|Only films/);
    return { taken, fake: TestBed.inject(MediaAssetRepositoryFake) };
  }
});
