import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { provideBatchTracingFakes } from '@marketplace/quality/batch-tracing/testing';
import { RegisterABatchPage } from '../register-a-batch-page/register-a-batch-page';

describe(RegisterABatchPage, () => {
  it('sends what was filled in', async () => {
    const api = openPage();
    await fillInForm({
      'Batch number': 'Harbour',
      'Item it holds': 'Harbour',
      'Quantity received': 5,
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Register it' }),
    );

    expect(await screen.findByText('The batch is registered.')).toBeInstanceOf(
      HTMLElement,
    );
    expect(api.writes).toMatchObject([
      { body: { kind: 'quality/batch-tracing/register-a-batch' } },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Register it' }),
    );

    expect((await screen.findAllByText('Fill this in')).length).toBeGreaterThan(
      0,
    );
    expect(api.writes).toEqual([]);
  });

  it('keeps the answers when sending fails', async () => {
    const api = openPage();
    api.fail('POST', 'markets/wheels/requests', 503);
    await fillInForm({
      'Batch number': 'Harbour',
      'Item it holds': 'Harbour',
      'Quantity received': 5,
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Register it' }),
    );

    expect(
      await screen.findByText(
        'That didn’t work. Your answers are still here, so try it again.',
      ),
    ).toBeInstanceOf(HTMLElement);
  });

  function openPage() {
    TestBed.configureTestingModule({
      providers: [
        provideBatchTracingFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(RegisterABatchPage);
    return api;
  }
});
