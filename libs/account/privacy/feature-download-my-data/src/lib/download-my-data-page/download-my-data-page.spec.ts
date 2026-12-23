import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  PRIVACY_PATH,
  providePrivacyFakes,
} from '@marketplace/account/privacy/testing';
import { ApiClientFake } from '@marketplace/core/api/testing';
import { FileSaver } from '@marketplace/core/documents/data-access';
import { DownloadMyDataPage } from './download-my-data-page';

describe(DownloadMyDataPage, () => {
  it('saves what somebody chose, of what there is', async () => {
    const { saved } = openPage();
    const names = (await screen.findAllByRole('checkbox')).map(
      (box) => (box as HTMLInputElement).labels?.[0].textContent,
    );
    expect(names.map((name) => name?.trim())).toEqual([
      expect.stringMatching(/^Addresses\s+1$/),
      expect.stringMatching(/^Orders\s+2$/),
    ]);

    await userEvent.click(screen.getByRole('checkbox', { name: /Addresses/ }));
    await userEvent.click(screen.getByRole('button', { name: 'Download' }));

    expect(await screen.findByText(/It is with your downloads/)).toBeInstanceOf(
      HTMLElement,
    );
    expect(saved.map(({ name }) => name)).toEqual(['my-data.json']);
    expect(JSON.parse(saved[0].content)).toEqual({
      order: [{ id: 'demo:0' }, { id: 'demo:1' }],
    });
  });

  it('says when a part of it can’t be had', async () => {
    const { saved, api } = openPage();
    api.fail('GET', `${PRIVACY_PATH}/records/order`, 503);

    await userEvent.click(
      await screen.findByRole('button', { name: 'Download' }),
    );

    expect(
      await screen.findByText(/We couldn’t collect everything/),
    ).toBeInstanceOf(HTMLElement);
    expect(saved).toEqual([]);
  });

  function openPage() {
    const saved: { name: string; content: string }[] = [];
    TestBed.configureTestingModule({
      providers: [
        providePrivacyFakes(),
        {
          provide: FileSaver,
          useValue: {
            save: (name: string, content: string) =>
              saved.push({ name, content }),
          },
        },
      ],
    });
    TestBed.createComponent(DownloadMyDataPage);
    return { saved, api: TestBed.inject(ApiClientFake) };
  }
});
