import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { documentTitle } from '@marketplace/entities/document/model';
import {
  DocumentRepositoryFake,
  documentMother,
} from '@marketplace/entities/document/testing';
import {
  TaxReturnsSeed,
  provideTaxReturnsFakes,
} from '@marketplace/finance/tax-returns/testing';
import { NextTaxReturnWidget } from '../next-tax-return-widget/next-tax-return-widget';

const document = documentMother.build({ id: 'demo:1', kind: 'report' });

describe(NextTaxReturnWidget, () => {
  it('leads to all about it', async () => {
    mountNextTaxReturn();

    const link = await screen.findByRole('link', { name: 'All tax returns' });
    await expect
      .poll(() => link.getAttribute('href'))
      .toBe('/wheels/finance/tax-returns');
  });

  it('disappears when there is nothing to show', async () => {
    mountNextTaxReturn({
      seed: { documents: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('No report is waiting');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountNextTaxReturn({ seed: { documents: [] } });

    const words = await screen.findByText('No report is waiting');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountNextTaxReturn({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountNextTaxReturn();

    expect(
      (await screen.findAllByText(documentTitle(document))).length,
    ).toBeGreaterThan(0);
  });

  function mountNextTaxReturn({
    seed = { documents: [document] },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: TaxReturnsSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideTaxReturnsFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
      ],
    });
    const repository = TestBed.inject(DocumentRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(NextTaxReturnWidget);
    return repository;
  }
});
