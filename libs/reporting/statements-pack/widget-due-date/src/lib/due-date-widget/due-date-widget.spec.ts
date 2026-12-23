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
  StatementsPackSeed,
  provideStatementsPackFakes,
} from '@marketplace/reporting/statements-pack/testing';
import { DueDateWidget } from '../due-date-widget/due-date-widget';

describe(DueDateWidget, () => {
  it('counts down to the next one', async () => {
    mountDueDate();

    expect(await screen.findByRole('timer')).toBeInstanceOf(HTMLElement);
  });

  it('says when nothing is coming', async () => {
    mountDueDate({ seed: { documents: [] }, options: { whenEmpty: 'say' } });

    expect(await screen.findByText('No pack is planned')).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('disappears when there is nothing to show', async () => {
    mountDueDate({ seed: { documents: [] }, options: { whenEmpty: 'hide' } });

    const words = await screen.findByText('No pack is planned');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountDueDate({ seed: { documents: [] } });

    const words = await screen.findByText('No pack is planned');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountDueDate({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  function mountDueDate({
    seed = {
      documents: [
        documentMother.build({
          id: 'demo:1',
          status: 'draft',
          startsAt: '2030-05-04T10:00:00Z',
        }),
      ],
    },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: StatementsPackSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideStatementsPackFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(DocumentRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(DueDateWidget);
    return repository;
  }
});
