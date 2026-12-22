import { TestBed } from '@angular/core/testing';
import {
  ActivatedRoute,
  convertToParamMap,
  provideRouter,
} from '@angular/router';
import { of } from 'rxjs';
import { screen, within } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { UPLOADED } from '@marketplace/core/media/testing';
import {
  PictureMaker,
  PictureOrder,
} from '@marketplace/content/media/data-access';
import {
  film,
  image,
  provideMediaFakes,
} from '@marketplace/content/media/testing';
import { MediaAsset } from '@marketplace/entities/media-asset/model';
import { MediaAssetRepositoryFake } from '@marketplace/entities/media-asset/testing';
import { PictureEditorPage } from './picture-editor-page';

const press = async (name: string) =>
  userEvent.click(await screen.findByRole('button', { name }));
const openTool = async (name: string) =>
  userEvent.click(await screen.findByRole('tab', { name }));

describe(PictureEditorPage, () => {
  it('cuts a picture, turns it, and saves it in its place', async () => {
    const { fake, orders } = await openEditor();

    await press('Square');
    expect(screen.getByText('800 by 800 pixels stay')).toBeInstanceOf(
      HTMLElement,
    );
    await press('Turn right');
    await openTool('Save');
    await press('Save');

    expect(await screen.findByText(/pier.webp is saved/)).toBeInstanceOf(
      HTMLElement,
    );
    expect(orders).toMatchObject([
      { source: '/pier.jpg', size: { width: 800, height: 800 } },
    ]);
    expect(fake.getMediaAssets()).toMatchObject([
      {
        name: 'pier.webp',
        picture: { src: UPLOADED.src, alt: 'The pier' },
        original: { src: '/pier.jpg' },
      },
    ]);
  });

  it('puts a smaller copy beside it', async () => {
    const { fake, orders } = await openEditor();
    await press('Mirror');
    await openTool('Save');

    const name = screen.getByLabelText('File name');
    await userEvent.clear(name);
    await userEvent.type(name, 'pier-small');
    await userEvent.selectOptions(screen.getByLabelText('Size'), '800');
    await press('Save as a copy');

    await screen.findByText(/pier-small.webp is saved/);
    expect(orders[0].size).toEqual({ width: 800, height: 533 });
    expect(fake.getMediaAssets()).toMatchObject([
      { name: 'pier-small.webp' },
      { name: 'pier.jpg', picture: { src: '/pier.jpg' } },
    ]);
  });

  it('writes on a picture, and takes it back', async () => {
    await openEditor();
    await openTool('Draw');

    await press('Text');
    const text = screen.getByRole('textbox', { name: 'Text' });
    await userEvent.clear(text);
    await userEvent.type(text, 'Rust');
    expect(within(drawing()).getByText('Rust')).toBeInstanceOf(SVGElement);

    await press('Remove what is chosen');
    expect(within(drawing()).queryByText('Rust')).toBeNull();

    await press('Undo');
    expect(within(drawing()).getByText('Rust')).toBeInstanceOf(SVGElement);
  });

  it('needs no new file to say what matters', async () => {
    const { fake, orders } = await openEditor();
    await openTool('Focus');

    const focus = screen.getByRole('button', { name: 'What matters' });
    focus.focus();
    await userEvent.keyboard('{Shift>}{ArrowLeft}{/Shift}');
    await openTool('Save');
    await press('Save');

    await screen.findByText(/is saved/);
    expect(orders).toEqual([]);
    expect(fake.getMediaAssets()[0].picture?.src).toMatch(
      /^\/pier\.jpg#focus=0\.49/,
    );
  });

  it('keeps what somebody did when saving fails', async () => {
    const { fake } = await openEditor();
    await press('Turn right');
    await openTool('Save');
    fake.refuse(503);

    await press('Save');

    expect(await screen.findByRole('alert')).toBeInstanceOf(HTMLElement);
    expect(screen.getByRole('button', { name: 'Undo' })).toHaveProperty(
      'disabled',
      false,
    );
  });

  it('has nothing to do for a film', async () => {
    await openEditor(film());

    expect(
      await screen.findByText('Only pictures can be edited here'),
    ).toBeInstanceOf(HTMLElement);
  });

  const drawing = () =>
    screen.getByRole<SVGSVGElement & HTMLElement>('img', { name: 'The pier' });

  async function openEditor(asset: MediaAsset = image()) {
    const orders: PictureOrder[] = [];
    TestBed.configureTestingModule({
      providers: [
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: { paramMap: of(convertToParamMap({ id: asset.id })) },
        },
        provideMediaFakes({ files: [asset] }),
        {
          provide: PictureMaker,
          useValue: {
            make: async (_, order) => {
              orders.push(order);
              return new File(['pixels'], order.name, { type: order.type });
            },
          } satisfies Pick<PictureMaker, 'make'>,
        },
      ],
    });
    TestBed.createComponent(PictureEditorPage);
    await screen.findByRole('heading', { name: 'Picture editor' });
    return { orders, fake: TestBed.inject(MediaAssetRepositoryFake) };
  }
});
