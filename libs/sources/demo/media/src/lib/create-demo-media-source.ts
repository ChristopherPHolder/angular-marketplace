import { ApiError } from '@marketplace/core/api/util';
import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import type { MediaSource } from '@marketplace/core/media/contract';
import { UploadRequest, checkFile } from '@marketplace/core/media/util';
import type { DemoConnection } from '@marketplace/sources/demo/connection';

const MINUTES = 15;

/** What came in at the address of a ticket. */
export interface ArrivedFile {
  readonly type: string;
  /** In bytes. */
  readonly size: number;
  /** Where it can be seen, such as `/media/demo/12.jpg`. */
  readonly src: string;
  readonly width: number;
  readonly height: number;
}

export interface DemoMediaSource extends MediaSource {
  /** Whoever answers at the address of a ticket says here what arrived. */
  arrived(id: string, file: ArrivedFile): void;
}

interface Expected {
  readonly request: UploadRequest;
  readonly until: number;
  readonly file?: ArrivedFile;
}

/** Hands out places to upload to, and remembers what came. */
export function createDemoMediaSource(
  market: MarketConfiguration,
  connection: DemoConnection,
): DemoMediaSource {
  const demo = connection.market(market);
  const uploads = new Map<string, Expected>();
  let last = 0;

  const expected = (id: string): Expected => {
    const upload = uploads.get(id);
    if (!upload) throw new ApiError(404, `Nobody announced the upload ${id}`);
    return upload;
  };

  return {
    async prepareUpload(request) {
      const problem = checkFile(request);
      if (problem)
        throw new ApiError(422, problem.text.replace('{name}', request.name));
      const id = `${market.market}-${++last}`;
      uploads.set(id, {
        request,
        until: demo.now().getTime() + MINUTES * 60_000,
      });
      return { id, url: `/api/media/uploads/${id}` };
    },
    arrived(id, file) {
      const upload = expected(id);
      if (demo.now().getTime() > upload.until) {
        uploads.delete(id);
        throw new ApiError(
          410,
          'This place to upload to was only open for a short time',
        );
      }
      uploads.set(id, { ...upload, file });
    },
    async finishUpload(id) {
      const { request, file } = expected(id);
      if (!file) throw new ApiError(409, `${request.name} didn't arrive yet`);
      if (file.type !== request.type || file.size !== request.size) {
        uploads.delete(id);
        throw new ApiError(
          422,
          `What arrived isn't the ${request.name} that was announced`,
        );
      }
      const { src, width, height } = file;
      return { src, width, height, alt: '' };
    },
    async remove(id) {
      expected(id);
      uploads.delete(id);
    },
  };
}
