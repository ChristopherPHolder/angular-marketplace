import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { itemTitle } from '@marketplace/entities/item/model';
import {
  ItemRepositoryFake,
  itemMother,
} from '@marketplace/entities/item/testing';
import {
  ComplaintAnalysisSeed,
  provideComplaintAnalysisFakes,
} from '@marketplace/quality/complaint-analysis/testing';
import { WorstProductWidget } from '../worst-product-widget/worst-product-widget';

const item = itemMother.build({ id: 'demo:1', status: 'review' });

describe(WorstProductWidget, () => {
  it('leads to all about it', async () => {
    mountWorstProduct();

    const link = await screen.findByRole('link', {
      name: 'Open under the lens',
    });
    await expect
      .poll(() => link.getAttribute('href'))
      .toBe('/wheels/quality/complaint-analysis');
  });

  it('disappears when there is nothing to show', async () => {
    mountWorstProduct({ seed: { items: [] }, options: { whenEmpty: 'hide' } });

    const words = await screen.findByText('No item stands out');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountWorstProduct({ seed: { items: [] } });

    const words = await screen.findByText('No item stands out');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountWorstProduct({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountWorstProduct();

    expect(
      (await screen.findAllByText(itemTitle(item))).length,
    ).toBeGreaterThan(0);
  });

  function mountWorstProduct({
    seed = { items: [item] },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: ComplaintAnalysisSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideComplaintAnalysisFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(ItemRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(WorstProductWidget);
    return repository;
  }
});
