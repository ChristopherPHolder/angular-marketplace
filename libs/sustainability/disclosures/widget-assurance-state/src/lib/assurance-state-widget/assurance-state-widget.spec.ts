import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  DocumentRepositoryFake,
  documentMother,
} from '@marketplace/entities/document/testing';
import {
  DisclosuresSeed,
  provideDisclosuresFakes,
} from '@marketplace/sustainability/disclosures/testing';
import { AssuranceStateWidget } from '../assurance-state-widget/assurance-state-widget';

describe(AssuranceStateWidget, () => {
  it('names the groups and what they come to', async () => {
    mountAssuranceState();

    expect((await screen.findAllByRole('rowheader')).length).toBeGreaterThan(0);
  });

  it('shows no more groups than the market wants', async () => {
    mountAssuranceState({ options: { count: 1 } });

    expect(await screen.findAllByRole('rowheader')).toHaveLength(1);
  });

  it('disappears when there is nothing to show', async () => {
    mountAssuranceState({
      seed: { documents: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('There are no documents');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountAssuranceState({ seed: { documents: [] } });

    const words = await screen.findByText('There are no documents');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountAssuranceState({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  function mountAssuranceState({
    seed = { documents: documentMother.list(4) },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: DisclosuresSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideDisclosuresFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(DocumentRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(AssuranceStateWidget);
    return repository;
  }
});
