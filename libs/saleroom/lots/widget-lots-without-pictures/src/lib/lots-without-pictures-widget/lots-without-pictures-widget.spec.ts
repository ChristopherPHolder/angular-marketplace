import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  LotRepositoryFake,
  lotMother,
} from '@marketplace/entities/lot/testing';
import { LotsSeed, provideLotsFakes } from '@marketplace/saleroom/lots/testing';
import { LotsWithoutPicturesWidget } from '../lots-without-pictures-widget/lots-without-pictures-widget';

describe(LotsWithoutPicturesWidget, () => {
  it('shows no more than the market wants', async () => {
    mountLotsWithoutPictures({ options: { count: 2 } });

    // The list has an order of its own, so any two of them may be the ones shown.
    const names = [...new Set(lotMother.list(4).map((one) => one.title))];
    const shown = () =>
      names.filter((name) => screen.queryAllByText(name).length).length;
    await expect.poll(shown).toBeGreaterThan(0);
    expect(shown()).toBeLessThanOrEqual(2);
  });

  it('leaves the heading to a tab around it', async () => {
    mountLotsWithoutPictures({ label: 'In a tab' });

    await screen.findAllByText(lotMother.list(1)[0].title);
    expect(
      screen.queryByRole('heading', { name: 'Lots without pictures' }),
    ).toBeNull();
  });

  it('disappears when there is nothing to show', async () => {
    mountLotsWithoutPictures({
      seed: { lots: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('Every lot has its picture');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountLotsWithoutPictures({ seed: { lots: [] } });

    const words = await screen.findByText('Every lot has its picture');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountLotsWithoutPictures({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountLotsWithoutPictures();

    expect(
      (await screen.findAllByText(lotMother.list(1)[0].title)).length,
    ).toBeGreaterThan(0);
  });

  function mountLotsWithoutPictures({
    seed = { lots: lotMother.list(4, { picture: undefined, number: 7 }) },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: LotsSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideLotsFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
      ],
    });
    const repository = TestBed.inject(LotRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(LotsWithoutPicturesWidget);
    return repository;
  }
});
