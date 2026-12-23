import { TestBed } from '@angular/core/testing';
import {
  Router,
  provideRouter,
  withComponentInputBinding,
} from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { sourceConnectionTitle } from '@marketplace/entities/source-connection/model';
import {
  SourceConnectionRepositoryFake,
  sourceConnectionMother,
} from '@marketplace/entities/source-connection/testing';
import {
  PriceComparisonSeed,
  providePriceComparisonFakes,
} from '@marketplace/marketing/price-comparison/testing';
import { ProductFeedsPage } from '../product-feeds-page/product-feeds-page';

describe(ProductFeedsPage, () => {
  it('shows what there is', async () => {
    const sourceConnections = sourceConnectionMother.list(3, {});
    await openPage({ sourceConnections });

    expect(
      await screen.findByRole('heading', { level: 1, name: 'Product feeds' }),
    ).toBeInstanceOf(HTMLElement);
    expect(
      (await screen.findAllByText(sourceConnectionTitle(sourceConnections[0])))
        .length,
    ).toBeGreaterThan(0);
  });

  it('finds by words, and keeps them in the address', async () => {
    await openPage({
      sourceConnections: [
        sourceConnectionMother.build({ id: 'demo:1', name: 'Lantern' }),
        sourceConnectionMother.build({ id: 'demo:2', name: 'Compass' }),
      ],
    });
    await screen.findAllByText('Compass');

    await userEvent.type(screen.getByRole('searchbox'), 'lantern{Enter}');

    await expect.poll(() => screen.queryAllByText('Compass')).toEqual([]);
    expect((await screen.findAllByText('Lantern')).length).toBeGreaterThan(0);
    expect(TestBed.inject(Router).url).toContain('q=lantern');
  });

  it('says so when nothing fits, and shows everything again', async () => {
    await openPage(
      { sourceConnections: sourceConnectionMother.list(2, {}) },
      '?q=xyzzy',
    );

    await userEvent.click(
      await screen.findByRole('button', { name: 'Show everything' }),
    );

    await expect.poll(() => screen.queryByText('Nothing fits')).toBeNull();
    expect(TestBed.inject(Router).url).not.toContain('q=');
  });

  it('can be tried again when it fails', async () => {
    const sourceConnections = sourceConnectionMother.list(1, {});
    await openPage({ sourceConnections }, '', 503);
    const again = await screen.findByRole('button', { name: 'Try again' });

    TestBed.inject(SourceConnectionRepositoryFake).refuse(undefined);
    await userEvent.click(again);

    expect(
      (await screen.findAllByText(sourceConnectionTitle(sourceConnections[0])))
        .length,
    ).toBeGreaterThan(0);
  });

  it('removes what was chosen, after asking', async () => {
    await openPage({ sourceConnections: sourceConnectionMother.list(2, {}) });

    await userEvent.click((await screen.findAllByRole('checkbox'))[1]);
    await userEvent.click(
      await screen.findByRole('button', { name: 'Remove' }),
    );
    await userEvent.click(
      await screen.findByRole('button', { name: 'Really remove them' }),
    );

    await expect
      .poll(
        () =>
          TestBed.inject(SourceConnectionRepositoryFake).getSourceConnections()
            .length,
      )
      .toBe(1);
  });

  it('starts with the filters from the address', async () => {
    const [first, second] = sourceConnectionMother.list(2);
    await openPage(
      {
        sourceConnections: [
          { ...first, status: 'setup' },
          { ...second, status: 'connected' },
        ],
      },
      '?status=connected',
    );

    expect(
      (await screen.findAllByText(sourceConnectionTitle(second))).length,
    ).toBeGreaterThan(0);
    expect(screen.queryAllByText(sourceConnectionTitle(first))).toEqual([]);
  });

  async function openPage(
    seed: PriceComparisonSeed,
    query = '',
    refusal?: number,
  ) {
    TestBed.configureTestingModule({
      providers: [
        providePriceComparisonFakes(seed),
        provideApiClientFake(),
        provideRouter(
          [{ path: 'page', component: ProductFeedsPage }],
          withComponentInputBinding(),
        ),
      ],
    });
    TestBed.inject(SourceConnectionRepositoryFake).refuse(refusal);
    await RouterTestingHarness.create(`/page${query}`);
  }
});
