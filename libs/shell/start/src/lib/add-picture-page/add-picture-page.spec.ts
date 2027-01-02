import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import userEvent from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { FileSender, SendOptions } from '@marketplace/core/media/data-access';
import { AddPicturePage } from './add-picture-page';

describe(AddPicturePage, () => {
  it('sends the picture to the one place the agent waits at', async () => {
    const sent: string[] = [];
    const sender: Pick<FileSender, 'send'> = {
      send: async (url: string, file: Blob, { onProgress }: SendOptions) => {
        onProgress(1);
        sent.push(`${url} ${file.type}`);
      },
    };
    TestBed.configureTestingModule({
      providers: [
        provideApiClientFake(),
        { provide: FileSender, useValue: sender },
      ],
    });
    const { componentRef } = TestBed.createComponent(AddPicturePage);
    componentRef.setInput('upload', 'a-secret');
    const field = await screen.findByLabelText(/Take a photo/);

    await userEvent.upload(
      field,
      new File(['leaf'], 'leaf.jpg', { type: 'image/jpeg' }),
    );

    await screen.findByText('Your picture is here');
    expect(sent).toEqual(['/api/media/files/a-secret image/jpeg']);
  });
});
