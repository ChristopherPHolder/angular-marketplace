import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { providePurchaseListsFakes } from '@marketplace/procurement/purchase-lists/testing';
import { ShareAPurchaseListPage } from '../share-a-purchase-list-page/share-a-purchase-list-page';

describe(ShareAPurchaseListPage, () => {
  it('sends what was filled in', async () => {
    const api = openPage();
    await fillInForm({ 'Colleague or team': 'Harbour' });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Share it' }),
    );

    expect(
      await screen.findByText('Shared. They find it among their lists.'),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toMatchObject([
      {
        body: {
          kind: 'procurement/purchase-lists/share-a-purchase-list',
          about: 'demo:4',
        },
      },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Share it' }),
    );

    expect((await screen.findAllByText('Fill this in')).length).toBeGreaterThan(
      0,
    );
    expect(api.writes).toEqual([]);
  });

  it('keeps the answers when sending fails', async () => {
    const api = openPage();
    api.fail('POST', 'markets/wheels/requests', 503);
    await fillInForm({ 'Colleague or team': 'Harbour' });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Share it' }),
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
        providePurchaseListsFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(ShareAPurchaseListPage, {
      bindings: [inputBinding('listingId', () => 'demo:4')],
    });
    return api;
  }
});
