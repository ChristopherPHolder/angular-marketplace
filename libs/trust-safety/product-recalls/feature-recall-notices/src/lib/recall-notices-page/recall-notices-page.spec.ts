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
import { recallTitle } from '@marketplace/entities/recall/model';
import {
  RecallRepositoryFake,
  recallMother,
} from '@marketplace/entities/recall/testing';
import {
  ProductRecallsSeed,
  provideProductRecallsFakes,
} from '@marketplace/trust-safety/product-recalls/testing';
import { RecallNoticesPage } from '../recall-notices-page/recall-notices-page';

describe(RecallNoticesPage, () => {
  it('shows what there is', async () => {
    const recalls = recallMother.list(3, {});
    await openPage({ recalls });

    expect(
      await screen.findByRole('heading', { level: 1, name: 'Recall notices' }),
    ).toBeInstanceOf(HTMLElement);
    expect(
      (await screen.findAllByText(recallTitle(recalls[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('finds by words, and keeps them in the address', async () => {
    await openPage({
      recalls: [
        recallMother.build({ id: 'demo:1', title: 'Lantern' }),
        recallMother.build({ id: 'demo:2', title: 'Compass' }),
      ],
    });
    await screen.findAllByText('Compass');

    await userEvent.type(screen.getByRole('searchbox'), 'lantern{Enter}');

    await expect.poll(() => screen.queryAllByText('Compass')).toEqual([]);
    expect((await screen.findAllByText('Lantern')).length).toBeGreaterThan(0);
    expect(TestBed.inject(Router).url).toContain('q=lantern');
  });

  it('says so when nothing fits, and shows everything again', async () => {
    await openPage({ recalls: recallMother.list(2, {}) }, '?q=xyzzy');

    await userEvent.click(
      await screen.findByRole('button', { name: 'Show everything' }),
    );

    await expect.poll(() => screen.queryByText('Nothing fits')).toBeNull();
    expect(TestBed.inject(Router).url).not.toContain('q=');
  });

  it('can be tried again when it fails', async () => {
    const recalls = recallMother.list(1, {});
    await openPage({ recalls }, '', 503);
    const again = await screen.findByRole('button', { name: 'Try again' });

    TestBed.inject(RecallRepositoryFake).refuse(undefined);
    await userEvent.click(again);

    expect(
      (await screen.findAllByText(recallTitle(recalls[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('does the same with several at once', async () => {
    await openPage({ recalls: recallMother.list(2, { status: 'draft' }) });

    await userEvent.click(
      await screen.findByRole('checkbox', { name: 'Choose all on this page' }),
    );
    await userEvent.click(
      await screen.findByRole('button', { name: 'Open again (2)' }),
    );

    await expect
      .poll(() =>
        TestBed.inject(RecallRepositoryFake)
          .getRecalls()
          .map(({ status }) => status),
      )
      .toEqual(['open', 'open']);
  });

  it('starts with the filters from the address', async () => {
    const [first, second] = recallMother.list(2);
    await openPage(
      {
        recalls: [
          { ...first, status: 'draft' },
          { ...second, status: 'open' },
        ],
      },
      '?status=open',
    );

    expect(
      (await screen.findAllByText(recallTitle(second))).length,
    ).toBeGreaterThan(0);
    expect(screen.queryAllByText(recallTitle(first))).toEqual([]);
  });

  async function openPage(
    seed: ProductRecallsSeed,
    query = '',
    refusal?: number,
  ) {
    TestBed.configureTestingModule({
      providers: [
        provideProductRecallsFakes(seed),
        provideApiClientFake(),
        provideRouter(
          [{ path: 'page', component: RecallNoticesPage }],
          withComponentInputBinding(),
        ),
      ],
    });
    TestBed.inject(RecallRepositoryFake).refuse(refusal);
    await RouterTestingHarness.create(`/page${query}`);
  }
});
