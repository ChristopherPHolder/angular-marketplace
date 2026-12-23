import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  ItemRepositoryFake,
  itemMother,
} from '@marketplace/entities/item/testing';
import {
  InspectionSeed,
  provideInspectionFakes,
} from '@marketplace/returns-center/inspection/testing';
import { DisposalShareWidget } from '../disposal-share-widget/disposal-share-widget';

describe(DisposalShareWidget, () => {
  it('adds up what counts', async () => {
    mountDisposalShare();
    const bar = await screen.findByRole('progressbar');

    await expect.poll(() => bar.getAttribute('aria-valuenow')).toBe('4');
  });

  it('disappears when there is nothing to show', async () => {
    mountDisposalShare({ seed: { items: [] }, options: { whenEmpty: 'hide' } });

    const words = await screen.findByText('Nothing was inspected');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountDisposalShare({ seed: { items: [] } });

    const words = await screen.findByText('Nothing was inspected');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountDisposalShare({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  function mountDisposalShare({
    seed = { items: itemMother.list(4, { status: 'retired' }) },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: InspectionSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideInspectionFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(ItemRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(DisposalShareWidget);
    return repository;
  }
});
