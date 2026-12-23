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
  GuaranteesSeed,
  provideGuaranteesFakes,
} from '@marketplace/treasury/guarantees/testing';
import { ExpiringWidget } from '../expiring-widget/expiring-widget';

describe(ExpiringWidget, () => {
  it('counts down to the next one', async () => {
    mountExpiring();

    expect(await screen.findByRole('timer')).toBeInstanceOf(HTMLElement);
  });

  it('says when nothing is coming', async () => {
    mountExpiring({ seed: { documents: [] }, options: { whenEmpty: 'say' } });

    expect(await screen.findByText('No guarantee runs out')).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('disappears when there is nothing to show', async () => {
    mountExpiring({ seed: { documents: [] }, options: { whenEmpty: 'hide' } });

    const words = await screen.findByText('No guarantee runs out');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountExpiring({ seed: { documents: [] } });

    const words = await screen.findByText('No guarantee runs out');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountExpiring({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  function mountExpiring({
    seed = {
      documents: [
        documentMother.build({
          id: 'demo:1',
          status: 'final',
          endsAt: '2030-05-04T10:00:00Z',
        }),
      ],
    },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: GuaranteesSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideGuaranteesFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(DocumentRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(ExpiringWidget);
    return repository;
  }
});
