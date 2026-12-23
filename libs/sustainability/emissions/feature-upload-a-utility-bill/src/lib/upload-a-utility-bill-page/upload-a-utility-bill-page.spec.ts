import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { provideEmissionsFakes } from '@marketplace/sustainability/emissions/testing';
import { UploadAUtilityBillPage } from '../upload-a-utility-bill-page/upload-a-utility-bill-page';

describe(UploadAUtilityBillPage, () => {
  it('sends what was filled in', async () => {
    const api = openPage();
    await fillInForm({
      'Link to the bill': 'https://harbour.example/file',
      'Period ending': '2026-04-02',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Upload' }),
    );

    expect(
      await screen.findByText('The bill is filed for counting.'),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toMatchObject([
      { body: { kind: 'sustainability/emissions/upload-a-utility-bill' } },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Upload' }),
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
      'Link to the bill': 'https://harbour.example/file',
      'Period ending': '2026-04-02',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Upload' }),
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
        provideEmissionsFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(UploadAUtilityBillPage);
    return api;
  }
});
