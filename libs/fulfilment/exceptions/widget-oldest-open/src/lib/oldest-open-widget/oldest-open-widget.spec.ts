import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { caseTitle } from '@marketplace/entities/case/model';
import {
  CaseRepositoryFake,
  caseMother,
} from '@marketplace/entities/case/testing';
import {
  ExceptionsSeed,
  provideExceptionsFakes,
} from '@marketplace/fulfilment/exceptions/testing';
import { OldestOpenWidget } from '../oldest-open-widget/oldest-open-widget';

const supportCase = caseMother.build({ id: 'demo:1', status: 'open' });

describe(OldestOpenWidget, () => {
  it('leads to all about it', async () => {
    mountOldestOpen();

    const link = await screen.findByRole('link', { name: 'Open the case' });
    await expect
      .poll(() => link.getAttribute('href'))
      .toBe('/wheels/fulfilment/exceptions/order-exception/demo:1');
  });

  it('disappears when there is nothing to show', async () => {
    mountOldestOpen({ seed: { cases: [] }, options: { whenEmpty: 'hide' } });

    const words = await screen.findByText('Nothing is open');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountOldestOpen({ seed: { cases: [] } });

    const words = await screen.findByText('Nothing is open');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountOldestOpen({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountOldestOpen();

    expect(
      (await screen.findAllByText(caseTitle(supportCase))).length,
    ).toBeGreaterThan(0);
  });

  function mountOldestOpen({
    seed = { cases: [supportCase] },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: ExceptionsSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideExceptionsFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(CaseRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(OldestOpenWidget);
    return repository;
  }
});
