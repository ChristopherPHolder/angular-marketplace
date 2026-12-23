import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  CatalogRepositoryFake,
  catalogMother,
} from '@marketplace/entities/catalog/testing';
import {
  HostedCatalogsSeed,
  provideHostedCatalogsFakes,
} from '@marketplace/procurement/hosted-catalogs/testing';
import { UploadStateWidget } from '../upload-state-widget/upload-state-widget';

describe(UploadStateWidget, () => {
  it('names the groups and what they come to', async () => {
    mountUploadState();

    expect((await screen.findAllByRole('rowheader')).length).toBeGreaterThan(0);
  });

  it('shows no more groups than the market wants', async () => {
    mountUploadState({ options: { count: 1 } });

    expect(await screen.findAllByRole('rowheader')).toHaveLength(1);
  });

  it('disappears when there is nothing to show', async () => {
    mountUploadState({
      seed: { catalogs: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('No catalog was uploaded');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountUploadState({ seed: { catalogs: [] } });

    const words = await screen.findByText('No catalog was uploaded');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountUploadState({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  function mountUploadState({
    seed = { catalogs: catalogMother.list(4) },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: HostedCatalogsSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideHostedCatalogsFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(CatalogRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(UploadStateWidget);
    return repository;
  }
});
