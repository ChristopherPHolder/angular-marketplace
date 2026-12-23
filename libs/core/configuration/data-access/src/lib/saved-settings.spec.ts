import { TestBed } from '@angular/core/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { SavedSettings } from './saved-settings';

const PAGE = 'operations/moderation/house-rules';
const PATH = `markets/wheels/settings/${PAGE}`;

describe(SavedSettings, () => {
  it('reads and saves what belongs to one page of this market', async () => {
    TestBed.configureTestingModule({
      providers: [provideMarket({ market: 'wheels' }), provideApiClientFake()],
    });
    const api = TestBed.inject(ApiClientFake);
    api.onGet(PATH, { fewestPictures: 2 });
    api.onPut(PATH, ({ body }: { body: unknown }) => body);
    const settings = TestBed.inject(SavedSettings);

    await expect(settings.read(PAGE)).resolves.toEqual({ fewestPictures: 2 });
    await expect(settings.save(PAGE, { fewestPictures: 3 })).resolves.toEqual({
      fewestPictures: 3,
    });
  });
});
