import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideHomeFakes } from '@marketplace/catalog-ops/home/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { RetryABatchPage } from '../retry-a-batch-page/retry-a-batch-page';

describe(RetryABatchPage, () => {
  it('sends what was filled in', async () => {
    const api = openPage();
    await fillInForm({ 'Batch name': 'Harbour' });
    await userEvent.click(await screen.findByRole('button', { name: 'Retry' }));

    expect(
      await screen.findByText('The failed rows are running again.'),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toMatchObject([
      { body: { kind: 'catalog-ops/home/retry-a-batch', about: 'demo:4' } },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(await screen.findByRole('button', { name: 'Retry' }));

    expect((await screen.findAllByText('Fill this in')).length).toBeGreaterThan(
      0,
    );
    expect(api.writes).toEqual([]);
  });

  it('keeps the answers when sending fails', async () => {
    const api = openPage();
    api.fail('POST', 'markets/wheels/requests', 503);
    await fillInForm({ 'Batch name': 'Harbour' });
    await userEvent.click(await screen.findByRole('button', { name: 'Retry' }));

    expect(
      await screen.findByText(
        'That didn’t work. Your answers are still here, so try it again.',
      ),
    ).toBeInstanceOf(HTMLElement);
  });

  function openPage() {
    TestBed.configureTestingModule({
      providers: [
        provideHomeFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(RetryABatchPage, {
      bindings: [inputBinding('listingId', () => 'demo:4')],
    });
    return api;
  }
});
